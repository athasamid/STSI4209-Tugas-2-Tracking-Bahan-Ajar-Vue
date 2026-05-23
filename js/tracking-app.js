const { createApp } = Vue;

createApp({
  data() {
    const trackingArray = Object.entries(tracking).map(([nomorDO, val]) => ({
      nomorDO,
      ...val
    }));

    return {
      dataDO: trackingArray,
      paketList: [...paket],
      pengirimanList: [...pengirimanList],
      stokList: [...stok],

      searchQuery: "",
      expanded: null,

      modalOpen: false,
      form: this.emptyForm(),
      errors: {},

      toast: {
        show: false,
        message: "",
        type: "success"
      },
      toastTimer: null
    };
  },

  computed: {
    filteredDO() {
      const q = this.searchQuery.toLowerCase();
      if (!q) return this.dataDO;
      return this.dataDO.filter(d =>
        d.nomorDO.toLowerCase().includes(q) ||
        d.nim.toLowerCase().includes(q) ||
        d.nama.toLowerCase().includes(q)
      );
    },

    selectedPaket() {
      if (!this.form.paket) return null;
      return this.paketList.find(p => p.kode === this.form.paket) || null;
    },

    totalHargaForm() {
      return this.selectedPaket ? this.selectedPaket.harga : 0;
    },

    nextNomorDO() {
      const year = new Date().getFullYear();
      const prefix = `DO${year}-`;
      const existing = this.dataDO
        .filter(d => d.nomorDO.startsWith(prefix))
        .map(d => parseInt(d.nomorDO.replace(prefix, ""), 10))
        .filter(n => !isNaN(n));
      const max = existing.length > 0 ? Math.max(...existing) : 0;
      const next = String(max + 1).padStart(4, "0");
      return `${prefix}${next}`;
    }
  },

  watch: {
    /**
     * Watcher 1: jika paket berubah, tampilkan toast info paket
     * supaya user tahu konsekuensi pilihannya (harga total ikut berubah).
     */
    "form.paket"(newVal) {
      if (newVal) {
        const p = this.paketList.find(x => x.kode === newVal);
        if (p) {
          this.showToast(`Paket "${p.nama}" dipilih (${this.formatRp(p.harga)})`, "info");
        }
      }
    },

    /**
     * Watcher 2: ketika user mulai mencari, otomatis tutup detail expand
     * agar tidak membingungkan saat hasil filter berubah.
     */
    searchQuery(newVal) {
      if (newVal) {
        this.expanded = null;
      }
    }
  },

  methods: {
    emptyForm() {
      return {
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: ""
      };
    },

    /**
     * Ambil info paket berdasarkan kode (untuk display di kartu DO).
     */
    paketInfo(kode) {
      const p = this.paketList.find(x => x.kode === kode);
      return p ? `${p.kode} - ${p.nama}` : kode;
    },

    /**
     * Lookup judul mata kuliah berdasarkan kode (untuk detail isi paket).
     */
    judulByKode(kode) {
      const s = this.stokList.find(x => x.kode === kode);
      return s ? `${kode} - ${s.judul}` : kode;
    },

    formatRp(value) {
      const n = Number(value) || 0;
      return "Rp " + n.toLocaleString("id-ID");
    },

    statusBadgeClass(status) {
      if (status === "Diterima") return "badge-safe";
      if (status === "Dalam Perjalanan") return "badge-warn";
      if (status === "Dibatalkan") return "badge-danger";
      return "badge-info";
    },

    toggleExpand(nomorDO) {
      this.expanded = this.expanded === nomorDO ? null : nomorDO;
    },

    openCreateModal() {
      this.form = this.emptyForm();
      this.errors = {};
      this.modalOpen = true;
    },

    closeModal() {
      this.modalOpen = false;
      this.errors = {};
    },

    setTodayDate() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      this.form.tanggalKirim = `${yyyy}-${mm}-${dd}`;
    },

    validateForm() {
      const e = {};
      if (!this.form.nim) e.nim = "NIM wajib diisi";
      else if (!/^\d+$/.test(this.form.nim)) e.nim = "NIM harus berupa angka";

      if (!this.form.nama) e.nama = "Nama wajib diisi";
      if (!this.form.ekspedisi) e.ekspedisi = "Pilih ekspedisi";
      if (!this.form.paket) e.paket = "Pilih paket bahan ajar";
      if (!this.form.tanggalKirim) e.tanggalKirim = "Tanggal kirim wajib diisi";

      this.errors = e;
      return Object.keys(e).length === 0;
    },

    saveDO() {
      if (!this.validateForm()) {
        this.showToast("Form belum valid, periksa kembali", "error");
        return;
      }

      const newDO = {
        nomorDO: this.nextNomorDO,
        nim: this.form.nim,
        nama: this.form.nama,
        ekspedisi: this.form.ekspedisi,
        paket: this.form.paket,
        tanggalKirim: this.form.tanggalKirim,
        total: this.totalHargaForm,
        status: "Dalam Perjalanan",
        perjalanan: [
          {
            waktu: this.currentDateTimeString(),
            keterangan: "DO dibuat, menunggu pickup oleh ekspedisi"
          }
        ]
      };

      this.dataDO.unshift(newDO);
      this.showToast(`DO ${newDO.nomorDO} berhasil dibuat`, "success");
      this.closeModal();
    },

    currentDateTimeString() {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    },

    showToast(message, type = "info") {
      this.toast.message = message;
      this.toast.type = type;
      this.toast.show = true;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toast.show = false;
      }, 2800);
    }
  }
}).mount("#app");
