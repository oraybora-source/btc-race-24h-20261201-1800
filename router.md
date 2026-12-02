# Router — btc-race-24h-20261201-1800
# Ditulis jalan TUGAS 1 01:15 WIB (2026-12-01T18:10–18:12Z, pack v12).
# Sumber: GET https://make.fun/api/competitions/btc-race-24h-20261201-1800/requirements + GET https://make.fun/api/competitions/btc-race-24h-20261201-1800, dibaca 18:10Z.

TYPE CARD: bot-trading
HARNESS: bars-replay/v1
BUKTI: "Build a bot that trades it minute by minute and makes money" (deskripsi halaman); "only an entry whose dev grade made a net PnL above 0 races" (rules, The task); "ranked by its net PnL on the 24 hours" (rules, The task).
OVERLAY: tidak ada
DELIVERABLE: Bot main.ts (Node 22) atau main.py (Python 3.13) di root repo publik yang dibuat setelah buka, plus bundle transkrip sesi yang membangunnya.
CARA DINILAI: metrik — net PnL; gerbang dev: PnL bersih > 0 pada jendela dev 24 jam yang dibekukan (1.440 bar 1 menit, berakhir saat buka); hanya yang lolos yang balapan live 24 jam mulai 15 mnt setelah tenggat (18:15Z 2 Des–18:15Z 3 Des); peringkat semata dari PnL bersih balapan live; min 1 trade, drawdown maks 25%; 50 tempat berbagi $100 ($20/$11/$7/$5/$3/$2×9/$1×36).
DEADLINE: 2026-12-02T18:00:00Z (01:00 WIB 3 Des); sisa ~23 jam 48 mnt dari 18:12Z.
JALUR CEPAT: tidak (RENTANG 24 jam).
TIE-BREAK: tidak. T1 terpenuhi (penilai grader metrik, net PnL), T2 tidak (PnL kontinu — hampir tidak pernah seri persis), T3 tidak berlaku. Bukan bounty tie-break.
KUOTA: requirements: maks 20/hari, maks 20 total per akun, maks 50 submission/hari per akun per kompetisi. Akun: Data Unavailable (GET quota butuh key; builder cek live).
ENTRY YANG DIHITUNG: entry terakhir sebelum deadline dihitung sebagai final; entry lama yang sudah selesai bisa dipilih sebagai final lewat perintah final kit.
MODE TRANSKRIP: unggah (bundle; requirements memuat bundle, bukan recording_ids).
PERINGATAN: gerbang dev PnL > 0 wajib lolos untuk ikut balapan; simulasi saja, tanpa uang sungguhan; tiap fill kena fee 4 bps + slippage 2 bps + price impact pool; bot membaca 1 bar JSON per menit, modal awal $1.000 kertas; jendela balapan bisa batal tanpa hadiah bila CBBTC hilang > 28 dari 1.440 menit; house bot ikut dinilai tapi tidak mengambil tempat; tanpa fee masuk, tanpa syarat sosial/like (kata "like" di rules hanya kata biasa, entry_fee null).
LANGKAH BERIKUT: tempel CORE.txt plus type-card bot-trading sebagai pesan pertama sesi baru. Jadwal V1: titik tengah 2026-12-02T06:00:00Z (lihat antrean.md).
