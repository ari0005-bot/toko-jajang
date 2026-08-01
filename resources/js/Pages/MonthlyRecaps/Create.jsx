import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create({ branches, months, years }) {
    const { data, setData, post, processing, errors } = useForm({
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
        branch_id: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('monthly-recaps.store'));
    };

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-slate-800 leading-tight">Buat Rekap Bulanan</h2>}>
            <Head title="Buat Rekap Bulanan" />

            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-slate-800">Form Rekap Bulanan</h3>
                        <p className="text-sm text-slate-400">Buat rekap untuk mengarsipkan data transaksi bulan tertentu. Data transaksi akan dihapus setelah rekap dibuat.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Tahun</label>
                            <select
                                value={data.year}
                                onChange={e => setData('year', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {years.map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                            {errors.year && <p className="mt-1 text-xs text-rose-600">{errors.year}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Bulan</label>
                            <select
                                value={data.month}
                                onChange={e => setData('month', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {Object.entries(months).map(([key, value]) => (
                                    <option key={key} value={key}>{value}</option>
                                ))}
                            </select>
                            {errors.month && <p className="mt-1 text-xs text-rose-600">{errors.month}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Cabang (Opsional)</label>
                            <select
                                value={data.branch_id}
                                onChange={e => setData('branch_id', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Semua Cabang</option>
                                {branches.map(branch => (
                                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                                ))}
                            </select>
                            {errors.branch_id && <p className="mt-1 text-xs text-rose-600">{errors.branch_id}</p>}
                            <p className="mt-1 text-xs text-slate-500">Kosongkan untuk merekap semua cabang sekaligus.</p>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                            <div className="flex items-start gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                <div>
                                    <p className="text-sm font-bold text-amber-800">Peringatan Penting</p>
                                    <p className="text-xs text-amber-700 mt-1">Setelah rekap dibuat, semua data transaksi untuk bulan dan cabang yang dipilih akan dihapus permanen. Pastikan Anda sudah membackup data jika diperlukan sebelum melanjutkan.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-sm"
                            >
                                {processing ? 'Memproses...' : 'Buat Rekap'}
                            </button>
                            <Link
                                href={route('monthly-recaps.index')}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl text-sm font-bold transition-all"
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
