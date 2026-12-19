/*
 * Data menu Kamrasa Cafe
 * Sumber: "MENU KAMRASA 2.pdf" (menu QR code yang berjalan).
 * Harga dalam ribuan rupiah (25 = Rp25.000).
 * - price: harga tunggal
 * - prices: [reguler, besar] untuk kopi (ikon gelas kecil & besar di menu)
 * - rec: true = Recommended
 * - iced: true = disajikan dingin
 * Ubah file ini saja untuk memperbarui menu di website.
 */
window.KAMRASA_MENU = {
  updated: "Juni 2026",
  notes: {
    espresso: "+ Espresso shot 5K",
  },
  categories: [
    {
      id: "kopi",
      name: "Coffee",
      icon: "fa-mug-hot",
      sizes: ["Reg", "Large"],
      items: [
        { name: "Kamrasa Latte", prices: [25, 30], rec: true, iced: true },
        { name: "Aren Latte", prices: [25, 30], rec: true, iced: true, badge: "Best Seller #1", img: "assets/img/products/aren-latte.jpg" },
        { name: "Ganteng Latte", prices: [30, 35], rec: true, iced: true, badge: "New", img: "assets/img/products/ganteng-latte.jpg" },
        { name: "Sebrang Latte", prices: [30, 35], rec: true, iced: true, img: "assets/img/products/sebrang-latte.jpg" },
        { name: "Hazelnut", prices: [25, 30], iced: true },
        { name: "Vanilla Latte", prices: [25, 30], iced: true },
        { name: "Tiramisu Palm Latte", prices: [25, 30], iced: true },
        { name: "Butterscotch", prices: [25, 30], iced: true },
        { name: "Cappuccino", prices: [25, 30], iced: true },
        { name: "Americano Coconut Palma", prices: [25, 30], rec: true, iced: true, img: "assets/img/products/americano-coconut-palma.jpg" },
        { name: "Americano", prices: [20, 25], iced: true },
      ],
    },
    {
      id: "non-kopi",
      name: "Non Coffee",
      icon: "fa-glass-water",
      items: [
        { name: "Coklat", price: 25, rec: true, iced: true },
        { name: "Milk Vanilla", price: 25, iced: true },
        { name: "Milk Mango", price: 25, rec: true, iced: true },
        { name: "Milo", price: 25, rec: true, iced: true },
        { name: "Coconut Kamrasa", price: 25, rec: true, iced: true },
        { name: "Milk Caramel", price: 25, iced: true },
        { name: "Milk Strawberry", price: 25, iced: true },
      ],
    },
    {
      id: "teh",
      name: "Tea",
      icon: "fa-leaf",
      items: [
        { name: "Green Tea", price: 25, rec: true, iced: true },
        { name: "Thai Tea", price: 25, rec: true, iced: true },
        { name: "Lemon Tea", price: 15, iced: true },
        { name: "Lychee Tea", price: 15, iced: true },
        { name: "Teh Tarik", price: 20, iced: true },
        { name: "Tea Ori", price: 10, iced: true },
        { name: "Tea Kamrasa", price: 15, rec: true, iced: true },
      ],
    },
    {
      id: "botolan",
      name: "Kopi Botolan",
      icon: "fa-bottle-water",
      sizes: ["500ml", "1 Liter"],
      items: [
        { name: "Aren", prices: [70, 130] },
        { name: "Kamrasa", prices: [80, 140] },
        { name: "Butterscotch", prices: [80, 140] },
        { name: "Hazelnut", prices: [80, 140] },
        { name: "Vanilla", prices: [80, 140] },
      ],
    },
    {
      id: "makanan-berat",
      name: "Makanan Berat",
      icon: "fa-bowl-rice",
      items: [
        { name: "Nasi Mangkok Paru Rica", price: 35, rec: true, img: "assets/img/products/nasi-paru-rica.jpg" },
        { name: "Nasi Gila", price: 30 },
        { name: "Ayam Mutilasi", price: 35, rec: true, badge: "Best Seller", img: "assets/img/products/ayam-mutilasi.jpg" },
        { name: "Nasi Goreng", price: 30 },
        { name: "Nasi Goreng Paru", price: 35, rec: true },
        { name: "Nasi Goreng Kampung", price: 30 },
        { name: "Nasi Goreng Kemangi", price: 30, rec: true },
        { name: "Ayam Saos Balado", price: 35 },
        { name: "Nasi Mangkok Ebi Furai", price: 35 },
        { name: "Ayam Oseng Bawang", price: 35 },
        { name: "Ayam Goreng", price: 35 },
        { name: "Ayam Goreng Katsu", price: 35 },
        { name: "Mie Nyemek", price: 25, rec: true },
        { name: "Mie Gila", price: 30 },
        { name: "Mie Goreng", price: 25 },
        { name: "Mie Goreng Tuna Asar", price: 30, rec: true },
        { name: "Ayam Saos BBQ", price: 35 },
        { name: "Sate Taichan", price: 35, rec: true, img: "assets/img/products/sate-taichan.jpg" },
        { name: "Mie Rebus", price: 20 },
      ],
    },
    {
      id: "makanan-ringan",
      name: "Makanan Ringan",
      icon: "fa-cookie-bite",
      items: [
        { name: "Bakso Bakar", price: 20 },
        { name: "Bakso Goreng", price: 20 },
        { name: "Bakso Tahu Kukus", price: 25 },
        { name: "Batagor (Bakso Tahu Goreng)", price: 30, rec: true, img: "assets/img/products/batagor.jpg", hideFeatured: true },
        { name: "Mix Platter", price: 35 },
        { name: "Cordon Bleu Bites", price: 30 },
        { name: "Kentang Goreng", price: 20 },
        { name: "Pangsit Goreng", price: 20 },
        { name: "Pisang Keju", price: 30 },
        { name: "Pisang Palm Sugar", price: 25, rec: true },
        { name: "Pisang Goreng Sambal", price: 25, rec: true },
        { name: "Singkong Goreng", price: 20 },
        { name: "Tela Tela", price: 10, rec: true },
        { name: "Singkong Keju", price: 30 },
        { name: "Sosis Bakar", price: 20 },
        { name: "Tahu Cabe Garam", price: 25 },
        { name: "Rotbar Caramel Keju", price: 25 },
        { name: "Rotbar Milo", price: 25, rec: true },
        { name: "Rotbar Coklat", price: 25 },
        { name: "Rotbar Keju", price: 25 },
        { name: "Otak Otak Bakar", price: 20 },
        { name: "Pempek", price: 35, rec: true, img: "assets/img/products/pempek.jpg" },
        { name: "Tempe Mendoan", price: 20 },
      ],
    },
  ],
};
