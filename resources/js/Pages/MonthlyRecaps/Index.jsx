import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ recaps }) {
    const formatRupiah = (num) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    };

    const getMonthName = (month) => {
        const months = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return months[month];
    };

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-slate-800 leading-tight">Rekap Bulanan</h2>}>
            <Head title="Rekap Bulanan" />

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Daftar Rekap Bulanan</h3>
                        <p className="text-sm text-slate-400">Ringkasan penjualan per bulan yang sudah diarsipkan.</p>
                    </div>
                    <Link
                        href={route('monthly-recaps.create')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-sm whitespace-nowrap flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        Buat Rekap Baru
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wider">
                                <th className="p-4 rounded-tl-xl font-bold">Bulan & Tahun</th>
                                <th className="p-4 font-bold">Cabang</th>
                                <th className="p-4 font-bold">Total Pendapatan</th>
                                <th className="p-4 font-bold">Jumlah Transaksi</th>
                                <th className="p-4 font-bold">Item Terjual</th>
                                <th className="p-4 font-bold">Tanggal Rekap</th>
                                <th className="p-4 rounded-tr-xl font-bold text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                            {recaps.data.length > 0 ? (
                                recaps.data.map((recap) => (
                                    <tr key={recap.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="p-4 font-bold text-slate-800">
                                            {getMonthName(recap.month)} {recap.year}
                                        </td>
                                        <td className="p-4">
                                            <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700">
                                                {recap.branch?.name || 'Semua Cabang'}
                                            </span>
                                        </td>
                                        <td className="p-4 font-bold text-emerald-600">{formatRupiah(recap.total_revenue)}</td>
                                        <td className="p-4">{recap.total_transactions}</td>
                                        <td className="p-4">{recap.total_items_sold}</td>
                                        <td className="p-4 text-slate-500">
                                            {recap.recapped_at ? new Date(recap.recapped_at).toLocaleDateString('id-ID') : '-'}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link
                                                href={route('monthly-recaps.show', recap.id)}
                                                className="inline-block bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-lg font-medium text-xs transition-colors shadow-sm"
                                            >
                                                Lihat Detail
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-slate-400">
                                        Belum ada rekap bulanan. Silakan buat rekap baru.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {recaps.links.length > 3 && (
                    <div className="mt-6 flex flex-wrap justify-center gap-1">
                        {recaps.links.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-1.5 text-xs rounded-xl transition-all ${
                                    link.active ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-100'
                                } ${!link.url && 'opacity-40 cursor-not-allowed'}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
