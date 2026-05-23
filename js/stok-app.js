const { createApp } = Vue;

createApp({
  data() {
    return {
      dataStok: [...stok],
      upbjjList: [...upbjjList],
      kategoriList: [...kategoriList],

      filter: {
        upbjj: "",
        kategori: "",
        sortBy: "",
        reorderOnly: false
      },

      modalOpen: false,
      modalMode: "add", // 'add' atau 'edit'
      editingKode: null,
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
    filteredStok() {
      let list = this.dataStok;

      if (this.filter.upbjj) {
        list = list.filter(item => item.upbjj === this.filter.upbjj);
      }

      if (this.filter.kategori) {
        list = list.filter(item => item.kategori === this.filter.kategori);
      }

      if (this.filter.reorderOnly) {
        list = list.filter(item => item.qty < item.safety || item.qty === 0);
      }

      // Sort (perlu copy array supaya tidak mutasi data asli)
      if (this.filter.sortBy) {
        list = [...list].sort((a, b) => {
          if (this.filter.sortBy === "judul") return a.judul.localeCompare(b.judul);
          if (this.filter.sortBy === "qty") return a.qty - b.qty;
          if (this.filter.sortBy === "harga") return a.harga - b.harga;
          return 0;
        });
      }

      return list;
    },

    countAman() {
      return this.dataStok.filter(i => i.qty >= i.safety && i.qty > 0).length;
    },

    countMenipis() {
      return this.dataStok.filter(i => i.qty > 0 && i.qty < i.safety).length;
    },

    countKosong() {
      return this.dataStok.filter(i => i.qty === 0).length;
    }
  },

  watch: {
    "filter.upbjj"(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.filter.kategori = "";
      }
    },

    "filter.reorderOnly"(newVal) {
      if (newVal) {
        const total = this.dataStok.filter(i => i.qty < i.safety || i.qty === 0).length;
        this.showToast(`Menampilkan ${total} bahan ajar yang perlu re-order`, "warning");
      }
    }
  },

  methods: {
    emptyForm() {
      return {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        qty: 0,
        safety: 0,
        harga: 0,
        catatanHTML: ""
      };
    },

    rowClass(item) {
      if (item.qty === 0) return "row-danger";
      if (item.qty < item.safety) return "row-warn";
      return "";
    },

    resetFilter() {
      this.filter.upbjj = "";
      this.filter.kategori = "";
      this.filter.sortBy = "";
      this.filter.reorderOnly = false;
      this.showToast("Filter telah direset", "info");
    },

    openAddModal() {
      this.modalMode = "add";
      this.editingKode = null;
      this.form = this.emptyForm();
      this.errors = {};
      this.modalOpen = true;
    },

    openEditModal(item) {
      this.modalMode = "edit";
      this.editingKode = item.kode;
      this.form = { ...item };
      this.errors = {};
      this.modalOpen = true;
    },

    closeModal() {
      this.modalOpen = false;
      this.errors = {};
    },

    validateForm() {
      const e = {};

      if (!this.form.kode) {
        e.kode = "Kode wajib diisi";
      } else if (this.modalMode === "add" &&
        this.dataStok.some(i => i.kode === this.form.kode)) {
        e.kode = "Kode sudah terdaftar";
      }

      if (!this.form.judul) e.judul = "Judul wajib diisi";
      if (!this.form.kategori) e.kategori = "Pilih salah satu kategori";
      if (!this.form.upbjj) e.upbjj = "Pilih UT-Daerah";
      if (!this.form.lokasiRak) e.lokasiRak = "Lokasi rak wajib diisi";

      if (this.form.qty === "" || this.form.qty < 0 || isNaN(this.form.qty)) {
        e.qty = "Qty harus angka >= 0";
      }
      if (this.form.safety === "" || this.form.safety < 0 || isNaN(this.form.safety)) {
        e.safety = "Safety harus angka >= 0";
      }
      if (this.form.harga === "" || this.form.harga < 0 || isNaN(this.form.harga)) {
        e.harga = "Harga harus angka >= 0";
      }

      this.errors = e;
      return Object.keys(e).length === 0;
    },

    saveForm() {
      if (!this.validateForm()) {
        this.showToast("Form belum valid, periksa kembali", "error");
        return;
      }

      if (this.modalMode === "add") {
        this.dataStok.unshift({ ...this.form });
        this.showToast(`Bahan ajar ${this.form.kode} berhasil ditambahkan`, "success");
      } else {
        const idx = this.dataStok.findIndex(i => i.kode === this.editingKode);
        if (idx !== -1) {
          this.dataStok[idx] = { ...this.form };
          this.showToast(`Bahan ajar ${this.form.kode} berhasil diperbarui`, "success");
        }
      }

      this.closeModal();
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
