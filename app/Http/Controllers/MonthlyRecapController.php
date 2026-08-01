<?php

namespace App\Http\Controllers;

use App\Models\MonthlyRecap;
use App\Models\Transaction;
use App\Models\TransactionItem;
use App\Models\Branch;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class MonthlyRecapController extends Controller
{
    /**
     * Display list of monthly recaps.
     */
    public function index(): Response
    {
        $recaps = MonthlyRecap::with('branch:id,name')
            ->orderByDesc('year')
            ->orderByDesc('month')
            ->paginate(20);

        return Inertia::render('MonthlyRecaps/Index', [
            'recaps' => $recaps,
        ]);
    }

    /**
     * Show form to create monthly recap.
     */
    public function create(): Response
    {
        $branches = Branch::active()->get(['id', 'name']);
        $months = [
            1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April',
            5 => 'Mei', 6 => 'Juni', 7 => 'Juli', 8 => 'Agustus',
            9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember'
        ];
        $years = range(date('Y') - 2, date('Y'));

        return Inertia::render('MonthlyRecaps/Create', [
            'branches' => $branches,
            'months' => $months,
            'years' => $years,
        ]);
    }

    /**
     * Store monthly recap and delete old transactions.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'year' => 'required|integer|min:2020|max:' . (date('Y') + 1),
            'month' => 'required|integer|min:1|max:12',
            'branch_id' => 'nullable|exists:branches,id',
        ]);

        $year = $validated['year'];
        $month = $validated['month'];
        $branchId = $validated['branch_id'];

        // Check if recap already exists
        $existingRecap = MonthlyRecap::where('year', $year)
            ->where('month', $month)
            ->when($branchId, function ($q) use ($branchId) {
                $q->where('branch_id', $branchId);
            })
            ->when(!$branchId, function ($q) {
                $q->whereNull('branch_id');
            })
            ->first();

        if ($existingRecap) {
            return back()->with('error', 'Rekap bulan ini sudah ada.');
        }

        DB::beginTransaction();
        try {
            // Calculate recap data
            $transactionsQuery = Transaction::whereYear('created_at', $year)
                ->whereMonth('created_at', $month)
                ->when($branchId, function ($q) use ($branchId) {
                    $q->where('branch_id', $branchId);
                })
                ->when(!$branchId, function ($q) {
                    $q->whereNull('branch_id');
                });

            $totalRevenue = $transactionsQuery->sum('total');
            $totalTransactions = $transactionsQuery->count();
            $totalItemsSold = TransactionItem::whereHas('transaction', function ($q) use ($year, $month, $branchId) {
                $q->whereYear('created_at', $year)
                    ->whereMonth('created_at', $month)
                    ->when($branchId, function ($q) use ($branchId) {
                        $q->where('branch_id', $branchId);
                    })
                    ->when(!$branchId, function ($q) {
                        $q->whereNull('branch_id');
                    });
            })->sum('qty');

            // Get top products for details
            $topProducts = TransactionItem::select('product_name', DB::raw('SUM(qty) as total_sold'), DB::raw('SUM(subtotal) as total_revenue'))
                ->whereHas('transaction', function ($q) use ($year, $month, $branchId) {
                    $q->whereYear('created_at', $year)
                        ->whereMonth('created_at', $month)
                        ->when($branchId, function ($q) use ($branchId) {
                            $q->where('branch_id', $branchId);
                        })
                        ->when(!$branchId, function ($q) {
                            $q->whereNull('branch_id');
                        });
                })
                ->groupBy('product_name')
                ->orderByDesc('total_sold')
                ->limit(10)
                ->get();

            // Create recap
            $recap = MonthlyRecap::create([
                'branch_id' => $branchId,
                'year' => $year,
                'month' => $month,
                'total_revenue' => $totalRevenue,
                'total_transactions' => $totalTransactions,
                'total_items_sold' => $totalItemsSold,
                'details' => [
                    'top_products' => $topProducts,
                ],
                'recapped_at' => now(),
            ]);

            // Delete old transactions and items
            $transactionIds = $transactionsQuery->pluck('id');
            TransactionItem::whereIn('transaction_id', $transactionIds)->delete();
            Transaction::whereIn('id', $transactionIds)->delete();

            DB::commit();

            return redirect()->route('monthly-recaps.index')->with('success', 'Rekap bulanan berhasil dibuat dan data transaksi lama telah dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Gagal membuat rekap: ' . $e->getMessage());
        }
    }

    /**
     * Show monthly recap details.
     */
    public function show(MonthlyRecap $monthlyRecap): Response
    {
        $monthlyRecap->load('branch:id,name');

        return Inertia::render('MonthlyRecaps/Show', [
            'recap' => $monthlyRecap,
        ]);
    }
}
