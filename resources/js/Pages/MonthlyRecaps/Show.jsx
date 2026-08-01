import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ recap }) {
    const formatRupiah = (num) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    };

    const getMonthName = (month) => {
        const months = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return months[month];
    };

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-slate-800 leading-tight">Detail Rekap Bulanan</h2>}>
            <Head title="Detail Rekap Bulanan" />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header Card */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-2xl font-bold text-slate-800">
                                {getMonthName(recap.month)} {recap.year}
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {recap.branch?.name || 'Semua Cabang'}
                            </p>
                        </div>
                        <Link
                            href={route('monthly-recaps.index')}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                        >
                            Kembali
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                            <p className="text-xs text-emerald-600 font-bold mb-1">Total Pendapatan</p>
                            <p className="text-2xl font-black text-emerald-700">{formatRupiah(recap.total_revenue)}</p>
                        </div>
                        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                            <p className="text-xs text-blue-600 font-bold mb-1">Jumlah Transaksi</p>
                            <p className="text-2xl font-black text-blue-700">{recap.total_transactions}</p>
                        </div>
                        <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
                            <p className="text-xs text-purple-600 font-bold mb-1">Item Terjual</p>
                            <p className="text-2xl font-black text-purple-700">{recap.total_items_sold}</p>
                        </div>
                    </div>

                    <div className="mt-4 text-xs text-slate-500">
                        <p>Direkap pada: {recap.recapped_at ? new Date(recap.recapped_at).toLocaleString('id-ID') : '-'}</p>
                    </div>
                </div>

                {/* Top Products */}
                {recap.details?.top_products && recap.details.top_products.length > 0 && (
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                        <h4 className="text-lg font-bold text-slate-800 mb-4">Produk Terlaris</h4>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wider">
                                        <th className="p-3 rounded-tl-xl font-bold">Nama Produk</th>
                                        <th className="p-3 font-bold">Jumlah Terjual</th>
                                        <th className="p-3 rounded-tr-xl font-bold text-right">Total Pendapatan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                                    {recap.details.top_products.map((product, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="p-3 font-medium text-slate-800">{product.product_name}</td>
                                            <td className="p-3">{product.total_sold}</td>
                                            <td className="p-3 text-right font-bold text-emerald-600">{formatRupiah(product.total_revenue)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Info Card */}
                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
                    <div className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <div>
                            <p className="text-sm font-bold text-slate-800">Informasi Arsip</p>
                            <p className="text-xs text-slate-600 mt-1">Data transaksi untuk periode ini telah diarsipkan dan dihapus dari database riwayat penjualan. Data ringkasan disimpan dalam rekap ini untuk referensi masa depan.</p>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
