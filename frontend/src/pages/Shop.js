import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, CheckCircle } from 'lucide-react';

const CrochetStore = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', 'home', 'fashion', 'accessories', 'gifts', 'custom', 'seasonal'];

  // Load data on mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setCart(savedCart);
    setWishlist(savedWishlist);
  }, []);
  const products = [
    // Home Decor (20 items)
    { id: 1, name: "Cozy Throw Blanket - Cream", category: "home", price: 1200, image: "https://images.unsplash.com/photo-1693387359607-f48d0a824b1e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y3JvY2hldCUyMGJsYW5rZXR8ZW58MHx8MHx8fDA%3D" },
    { id: 2, name: "Boho Wall Hanging", category: "home", price: 999, image: "https://images.unsplash.com/photo-1756364236167-02ca31db6171?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y3JvY2hldCUyMGJvaG8lMjB3YWxsJTIwaGFuZ2luZ3xlbnwwfHwwfHx8MA%3D%3D" },
    { id: 3, name: "Chunky Knit Blanket - Grey", category: "home", price: 1670, image: "https://images.unsplash.com/photo-1737044248827-52004f1583dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2h1bmt5JTIwa25pdCUyMGJsYW5rZXR8ZW58MHx8MHx8fDA%3D" },
    { id: 4, name: "Decorative Pillow Covers Set", category: "home", price: 699, image: "https://images.unsplash.com/photo-1657815113945-dc197374f731?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y3JvY2hldCUyMGRlY29yYXRpdmUlMjBwaWxsb3clMjBjb3ZlcnN8ZW58MHx8MHx8fDA%3D" },
    { id: 5, name: "Round Pouf Ottoman", category: "home", price: 1299, image: "https://media.istockphoto.com/id/821719484/photo/girl-shoes-on-white-carpet-in-bedroom-interior-design-with-polka-dot-bed-sheet.webp?a=1&b=1&s=612x612&w=0&k=20&c=mpEphrMOIh-f0Bh8atESlNf-Hk-h5CGHKlLHJY6WWds=" },
    { id: 6, name: "Table Runner - Rustic", category: "home", price: 699, image: "https://images.unsplash.com/photo-1693648800012-462fc2399863?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fGNyb2NoZXQlMjB0YWJsZSUyMGNvdmVyfGVufDB8fDB8fHww" },
    { id: 7, name: "Plant Hanger Trio", category: "home", price: 499, image: "https://images.unsplash.com/photo-1569367084749-c05aa4bab5eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvY2hldCUyMHBsYW50JTIwaGFuZ2VyJTIwdHJpb3xlbnwwfHwwfHx8MA%3D%3D" },
    { id: 8, name: "Decorative Basket Set", category: "home", price: 699, image: "https://images.unsplash.com/photo-1630224049692-673794300ba3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3JvY2hldCUyMGtuaXR0ZWQlMjBkZWNvcmF0aXZlJTIwYmFza2V0JTIwc2V0fGVufDB8fDB8fHww" },
    { id: 9, name: "Mandala Wall Art", category: "home", price: 590, image: "https://images.unsplash.com/photo-1729610484494-ca55836de072?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvY2hldCUyMG1hZGUlMjBtYW5kYWxhJTIwd2FsbCUyMGFydHxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 10, name: "Cushion Cover - Mustard", category: "home", price: 699, image: "https://media.istockphoto.com/id/1555147220/photo/close-up-house-details-2.webp?a=1&b=1&s=612x612&w=0&k=20&c=JPjg4RNBb5c-LhYOqFw1SEuJiozFcIywvP6sRmgvZLQ=" },
    { id: 11, name: "Floor Cushion - Large", category: "home", price: 999, image: "https://images.unsplash.com/photo-1559442308-469d7db2a852?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvY2hldCUyMGZsb29yJTIwY3VzaGlvbnxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 12, name: "Macrame Dream Catcher", category: "home", price: 299, image: "https://media.istockphoto.com/id/1337771903/photo/dream-catcher-hanging-on-a-boho-bedroom-wall.webp?a=1&b=1&s=612x612&w=0&k=20&c=wOujJCvJTVznrp74kEqdP91adTf2KaStCGmbiFbZGhY=" },
    { id: 13, name: "Throw Blanket - Multicolor", category: "home", price: 1399, image: "https://images.unsplash.com/photo-1660806281469-034cf79aae1f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNyb2NoZXQlMjB0aHJvdyUyMGJsYW5rZXQlMjBtdWx0aWNvbG9yfGVufDB8fDB8fHww" },
    { id: 14, name: "Ottoman Cover ", category: "home", price: 499, image: "https://media.istockphoto.com/id/1254241503/photo/nice-decoration-in-summer-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=rsF9cFUMk9BgIxxtFp0gk7QwdNKubxTybKJYD19zc0M=" },
    { id: 15, name: "Wall Pocket Organizer", category: "home", price: 299, image: "https://media.istockphoto.com/id/1400290919/photo/storage-with-essentials-hanging-on-wooden-folding-screen-in-bathroom-stylish-accessory.webp?a=1&b=1&s=612x612&w=0&k=20&c=TZZhulPgM0SHOLB7hQGrbVTvwnQFlaBLkm6tRvk23Fg=" },
    { id: 16, name: "Coasters Set of 6", category: "home", price: 299, image: "https://images.unsplash.com/photo-1627667539472-75fbc7f4654d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3JvY2hldCUyMGNvYXN0ZXJzJTIwc2V0JTIwb2YlMjA2fGVufDB8fDB8fHww" },
    { id: 17, name: "Placemat Set - Natural", category: "home", price: 699, image: "https://media.istockphoto.com/id/1254928732/photo/white-and-purple-hand-hooked-coaster-knitted-holders-for-hot-work.jpg?s=612x612&w=0&k=20&c=G25iBh_XgBD_dFPJY5FYuwA6pUunH7iTsWUWZr2PYcc=" },
    { id: 18, name: "Hanging Shelf Decor", category: "home", price: 599, image: "https://images.unsplash.com/photo-1647021453339-bf9ef807eea6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3JvY2hldCUyMGhhbmdpbmclMjBzaGVsZiUyMGRlY29yfGVufDB8fDB8fHww" },
    { id: 19, name: "Tissue Box Cover", category: "home", price: 399, image: "https://media.istockphoto.com/id/1441839086/photo/handmade-wicker-baskets-to-place-napkins-paper-tissues-for-the-bathroom-or-kitchen.webp?a=1&b=1&s=612x612&w=0&k=20&c=fhfXkLGeJDaIyeq742z901ZSNcrlKmENKjSnOVYBpdY=" },
    { id: 20, name: "Storage Bins Set", category: "home", price: 699, image: "https://media.istockphoto.com/id/1350472803/photo/wicker-baskets-handmade-on-a-white-background-texture-of-knitted-fabric-braids.webp?a=1&b=1&s=612x612&w=0&k=20&c=9dU13DI_OeLVd3sbql5JZDsESN-1rA9f3sdYRsKfKLU=" },

    // Fashion (20 items)
    { id: 21, name: "Handmade Cardigan ", category: "fashion", price: 1299, image: "https://www.crochetwithcarrie.com/wp-content/uploads/2022/01/crochet-ribbed-cardigan-1024x1024.jpg" },
    { id: 22, name: "Oversized Sweater ", category: "fashion", price: 1999, image: "https://images.unsplash.com/photo-1631541909061-71e349d1f203?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3dlYXRlcnxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 23, name: "Crop Top ", category: "fashion", price: 399, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSpfcNk3LyyA_A5geWMF3aiWcZJ_KsRSbh4cOrVBph0QHJso5PsLjVNIXjRUpRM_yZNFixS4R0lRr-ceWTYAw8YBhmdyVKANoKK_QhS_X-312jngvRAGq0colA" },
    { id: 24, name: "Boho Vest", category: "fashion", price: 480, image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSRwKp_tE_FKrf-knG9eWMPPVtr0roQIRe0I4xPkoni7ff1NMk78_Vxhisx371bx5T-KH-gpcvBfkTdf6b6kZFHpwoyHKs-2A" },
    { id: 25, name: "Poncho - Multicolor", category: "fashion", price: 720, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS7igE9HuYNzk6vOOR4MNUNkGLAdzWHMY0zn6JmQO_H4r7j8-hAoh4BBtnDVJGyUdur6j5a2RGYN6qCHqColLwo9Bi8dgnFRWTtgfOfwkHiru7JIFJXVB447A" },
    { id: 26, name: "Shawl ", category: "fashion", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVed0qwuw1HMhPeq_0EQl9gjvrt1Iur3-keg&s" },
    { id: 27, name: "Summer Tank Top", category: "fashion", price: 499, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH3tW8BjAN8w0EHQPXjoOpFNRJuDPibxvjRg&s" },
    { id: 28, name: "Granny Square Jacket", category: "fashion", price: 789, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoPP2HJq_Un29a9L-oqx4Dl8NcJEvNHOPrLw&s" },
    { id: 29, name: "Infinity Scarf - Navy", category: "fashion", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVGshbxLbNIxHm4x0QM89qbBVSqDZCBOKUYA&s" },
    { id: 30, name: "Halter Top - Black", category: "fashion", price: 499, image: "https://i.etsystatic.com/17158385/r/il/ec7ce2/5884912355/il_570xN.5884912355_5wlc.jpg" },
    { id: 31, name: "Kimono ", category: "fashion", price: 699, image: "https://preview.redd.it/i-made-my-first-crochet-pattern-a-warm-kimono-style-cardigan-v0-3bosp7djl7bf1.png?width=640&crop=smart&auto=webp&s=fb6856dc0bc7398ac105e3f2ab03f591873e411a" },
    { id: 32, name: "Bolero Shrug - Pink", category: "fashion", price: 499, image: "https://i.redd.it/anyone-know-where-to-find-a-pattern-for-these-shoulder-v0-7ofgrae93my91.jpg?width=954&format=pjpg&auto=webp&s=22f4e287183034d2ddc615a6bafd0ce17af95ee2" },
    { id: 33, name: "Beach Cover-Up", category: "fashion", price: 520, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9dk4qU_R3kYEOAXnDvJz_OkXpdL78-oIS4JPJ435Xpw&s" },
    { id: 34, name: "Cowl Neck Sweater", category: "fashion", price: 699, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwUZnBDUcV0i7asU--a3zmErGl4ioeCpDtzA&s" },
    { id: 35, name: "Triangular Shawl ", category: "fashion", price: 399, image: "https://kirstenhollowaydesigns.com/wp-content/uploads/2019/12/PrimroseProperEasyTriangleShawlCrochetPattern1_web.jpg" },
    { id: 36, name: "Hooded Cardigan", category: "fashion", price: 890, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPa5rTiTDoWXm3cisC-LnrnEgLFKPwmwX0g&s" },
    { id: 37, name: "Sleeveless Top ", category: "fashion", price: 599, image: "https://i0.wp.com/hookedonpatterns.com/wp-content/uploads/2024/08/Free-Callie-Lattice-Hem-Top-Crochet-Pattern-Completed-top-in-Pink.webp?resize=800%2C800&ssl=1" },
    { id: 38, name: "Wrap Cardigan ", category: "fashion", price: 799, image: "https://storage.googleapis.com/ribblr-disk/pics/38803/cover-4cdkf8dbxi.jpg" },
    { id: 39, name: "Crochet Dress ", category: "fashion", price: 1599, image: "https://i.redd.it/05c3ql76md371.jpg" },
    { id: 40, name: "Crochet Bikini Set", category: "fashion", price: 599, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvL9wUzNFYsSTzoGCYnOtBfUbq2ArnGKK39w&s" },

    // Accessories (20 items)
    { id: 41, name: "Summer Tote Bag", category: "accessories", price: 499, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiRzLyPaueQTReuunkaTjqquktpPOCv5_DGg&s" },
    { id: 42, name: "Slouchy Beanie ", category: "accessories", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4ioyhnHWedIxc7W_iVThgWsEVo0AgsTVSuA&s" },
    { id: 43, name: "Bucket Hat ", category: "accessories", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSza3rNYVUnrw5ARQELFotN6zIuC_R6AttstA&s" },
    { id: 44, name: "Crossbody Bag ", category: "accessories", price: 459, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQaAYZMR-E2_F01Btl6JzDiCaXzpBdqwwYUg&s" },
    { id: 45, name: "Headband ", category: "accessories", price: 199, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROtqYcCYBiKGpEJcLN6StbMhaoC41zpCctbA&s" },
    { id: 46, name: "Market Bag ", category: "accessories", price: 299, image: "https://hopelesslydevotedcrochet.com/wp-content/uploads/2022/05/5.png" },
    { id: 47, name: "Fingerless Gloves", category: "accessories", price: 399, image: "https://www.mjsoffthehookdesigns.com/wp-content/uploads/2025/10/6-4-878x1024.jpg" },
    { id: 48, name: "Earrings - Boho Style", category: "accessories", price: 159, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQmP_7M0f_XLL_Js_Ng22axM6Klob0U5So_w&s" },
    { id: 49, name: "Coin Purse - Colorful", category: "accessories", price: 199, image: "https://media.istockphoto.com/id/2236497372/photo/handmade-crochet-coin-purse-for-background-illustration-texture.webp?a=1&b=1&s=612x612&w=0&k=20&c=KHrxdPxdUHnzpAnqCAcYrzeeSQk_B4ug2O-NhfqvPnM=" },
    { id: 50, name: "Keychain - Tassel", category: "accessories", price: 199, image: "https://thecaffeinatedsnail.com/wp-content/uploads/2024/11/crochet-flower-keychain-pattern-hero-shot4.jpg" },
    { id: 51, name: "Belt - Braided", category: "accessories", price: 299, image: "https://i.pinimg.com/736x/54/c1/67/54c1678b761fbf2be0b3cfa84dc6e5f9.jpg" },
    { id: 52, name: "Scrunchies Set", category: "accessories", price: 199, image: "https://media.istockphoto.com/id/2222419563/photo/crocheting.webp?a=1&b=1&s=612x612&w=0&k=20&c=3WvrOxyQsRojeZq-RjAUg1Zxex9EgUUwlugXTLC72xE=" },
    { id: 53, name: "Phone Case - Lavender", category: "accessories", price: 699, image: "https://i.pinimg.com/564x/de/2e/0e/de2e0e21afe8dde55ce673e6d842270a.jpg" },
    { id: 54, name: "Sunglasses Case", category: "accessories", price: 399, image: "https://media.istockphoto.com/id/498215285/photo/case-wool-for-cell-phone.jpg?s=612x612&w=0&k=20&c=coKGxGA685S-T0Ll-ggfYtIEKNmP0fo5DyVSQsIAFAc=" },
    { id: 55, name: "Beret - Black", category: "accessories", price: 599, image: "https://forestgirlclothing.com/cdn/shop/products/IMG_3316_800x.jpg?v=1702930584" },
    { id: 56, name: "Necklace - Beaded", category: "accessories", price: 299, image: "https://wisecrafthandmade.com/wp-content/uploads/2013/08/crochetnecklace11.jpg" },
    { id: 57, name: "Bracelet Set", category: "accessories", price: 399, image: "https://i.etsystatic.com/7148875/r/il/d7e234/6097101360/il_570xN.6097101360_73yj.jpg" },
    { id: 58, name: "Wallet - Clutch Style", category: "accessories", price: 499, image: "https://crochetbymery.com/wp-content/uploads/2022/07/f3313110-ad14-49cb-aa7d-34ca5995fe95.jpg" },
    { id: 59, name: "Hair Clips Set", category: "accessories", price: 399, image: "https://s.alicdn.com/@sc04/kf/H0e4f083c85664f8a9e6af6dab11f4c6bY.jpg" },
    { id: 60, name: "Backpack - Mini", category: "accessories", price: 799, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Ixni1xmWMfzWiFACLjEqAUM-hVhn3GfpEg&s" },

    // Gifts (20 items)
    { id: 61, name: "Baby Blanket Set", category: "gifts", price: 1299, image: "https://media.istockphoto.com/id/1455072804/photo/crocheted-granny-squares-and-granny-square-blankets.jpg?s=612x612&w=0&k=20&c=un4xnZk1FozQPWKV-bVRj8zVxD44vDOVv4soBAIeNyc=" },
    { id: 62, name: "Newborn Booties", category: "gifts", price: 299, image: "https://media.istockphoto.com/id/629073276/photo/waiting-for-a-new-life-begining-knitted-hat-and-booties.webp?a=1&b=1&s=612x612&w=0&k=20&c=RavD6vPqfwvQMKNmMnCbgMrTgZ2wlweOXRqM1sf8G4I=" },
    { id: 63, name: "Amigurumi Bear", category: "gifts", price: 259, image: "https://media.istockphoto.com/id/2226911384/photo/cute-crocheted-bear-on-wooden-chair-against-white-background-space-for-text.webp?a=1&b=1&s=612x612&w=0&k=20&c=jTKpP3vgxXXz6hYk14PckmOWFHM1Gc8JcKq8ibKIj0M=" },
    { id: 64, name: "Gift Basket - Spa Set", category: "gifts", price: 1399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmmFlbqLWKDAzBkYFsmZ1cFyJ6bdGu4vbTFg&s" },
    { id: 65, name: "Wedding Ring Pillow", category: "gifts", price: 359, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3N-B7I0bkUE85LNEG1yV21pCZXpkqwlq0zQ&s" },
    { id: 66, name: "Photo Album Cover", category: "gifts", price: 599, image: "https://marvel-b1-cdn.bc0a.com/f00000000100327/cdn11.bigcommerce.com/s-wgzqwlngdf/images/stencil/728x728/products/51958/109590/F01597__61806.1713358948.jpg?c=1" },
    { id: 67, name: "Pet Sweater - Small", category: "gifts", price: 399, image: "https://www.yarnspirations.com/cdn/shop/files/RHC0713-014852M-V-1_960139f9-8c9e-42b3-850d-365b6f870b50.jpg?v=1694117434" },
    { id: 68, name: "Bookmark Set", category: "gifts", price: 129, image: "https://cdn.shopify.com/s/files/1/0774/5811/2825/files/free-crochet-strawberry-bookmark-set-2_medium2.png?v=1732161664" },
    { id: 69, name: "Coffee Mug Cozy", category: "gifts", price: 14, image: "https://richtexturescrochet.com/wp-content/uploads/2025/06/Suzette-Mug-Cozy-1-scaled.jpg" },
    { id: 70, name: "Toy Rattle - Bunny", category: "gifts", price: 169, image: "https://www.cuddlystitchescraft.com/wp-content/uploads/2023/01/SLEEPY-BUNNY-FREE-CROCHET-RATTLE-PATTERN.jpg" },
    { id: 71, name: "Bath Poufs Set", category: "gifts", price: 299, image: "https://i.etsystatic.com/32062691/r/il/20fbbd/4018965402/il_fullxfull.4018965402_1ojt.jpg" },
    { id: 72, name: "Jewelry Pouch", category: "gifts", price: 399, image: "https://i.etsystatic.com/32714989/r/il/234d89/5689855561/il_fullxfull.5689855561_q7gy.jpg" },
    { id: 73, name: "Wine Bottle Bag", category: "gifts", price: 599, image: "https://theyarnyway.com/wp-content/uploads/2015/06/IMG_1826-e1433334353574.jpg" },
    { id: 74, name: "Sachets Set ", category: "gifts", price: 299, image: "https://i.pinimg.com/736x/dd/08/75/dd0875dcc2b683e2e7707932e6a59a8c.jpg" },
    { id: 75, name: "Amigurumi Unicorn", category: "gifts", price: 299, image: "https://i.etsystatic.com/19698544/r/il/8e3da6/5841879645/il_570xN.5841879645_6uqd.jpg" },
    { id: 76, name: "Pacifier Holder", category: "gifts", price: 199, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKW25r5dkPB5NROVTmLtdBMbQRGJhe1Vs4nQ&s" },
    { id: 77, name: "Hand Towel Set", category: "gifts", price: 699, image: "https://www.stitching-together.com/wp-content/uploads/2022/04/crochet-hand-towels-pattern-free.jpg" },
    { id: 78, name: "Pen Holder", category: "gifts", price: 169, image: "https://i.pinimg.com/736x/91/ab/e9/91abe9e3aee1ab01c959c780900fc746.jpg" },
    { id: 79, name: "Door Hanger - Welcome", category: "gifts", price: 299, image: "https://i.pinimg.com/736x/2f/7e/ac/2f7eac080ee26db268c1c5549006b786.jpg" },
    { id: 80, name: "Gift Card Holder", category: "gifts", price: 199, image: "https://www.amylattacreations.com/wp-content/uploads/2014/10/gcholder2.jpg" },

    // Seasonal (20 items)
    { id: 81, name: "Holiday Ornaments Set", category: "seasonal", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpDIm6smYB9JYXiaujwZBkHqujdQKxu5n7EA&s" },
    { id: 82, name: "Christmas Stocking", category: "seasonal", price: 249, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAPdRFOX8C_z5hYh7ykI9UVSlA5nwbUzb1Mw&s" },
    { id: 83, name: "Snowflake Garland", category: "seasonal", price: 189, image: "https://i.etsystatic.com/9683387/r/il/61019c/5534719938/il_570xN.5534719938_oz6k.jpg" },
    { id: 84, name: "Easter Basket", category: "seasonal", price: 699, image: "https://www.deliacreates.com/wp-content/uploads/2023/03/Crochet-Easter-Basket-91.jpg" },
    { id: 85, name: "Pumpkin Decoration - Fall", category: "seasonal", price: 199, image: "https://offthebeatenhook.com/wp-content/uploads/2022/09/IMG_4634.jpg" },
    { id: 86, name: "Valentine Heart Wreath", category: "seasonal", price: 1280, image: "https://theruthlesscrafter.com/wp-content/uploads/2015/01/valentines-day-wreath.jpg" },
    { id: 87, name: "Halloween Ghost", category: "seasonal", price: 99, image: "https://i.pinimg.com/736x/a3/6c/9f/a36c9f14eba3348329d900aeeb9d711a.jpg" },
    { id: 88, name: "Spring Flower Basket", category: "seasonal", price: 699, image: "https://m.media-amazon.com/images/I/71E-9wGDF9L._AC_UF350,350_QL80_.jpg" },
    { id: 89, name: "Tree Skirt - Christmas", category: "seasonal", price: 459, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvA_1aAKUeaBkz7McOcm_Q-f5jnZfAiK3g5Q&s" },
    { id: 90, name: "Bunny Decoration - Easter", category: "seasonal", price: 199, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPt5mTN1U1jaHo20LsywEDqf0ue1hM8p49Ow&s" },
    { id: 91, name: "Autumn Leaf Garland", category: "seasonal", price: 199, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6EEXJaClGyEYKrp74mTGW8Ek7rNsu2U08-w&s" },
    { id: 92, name: "Snowman Table Decor", category: "seasonal", price: 269, image: "https://www.mjsoffthehookdesigns.com/wp-content/uploads/2025/12/2-2-878x1024.jpg" },
    { id: 93, name: "Reindeer Ornament", category: "seasonal", price: 169, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4uWfrTcXd9zB8f_Sqco1EimCSplJRD413bg&s" },
    { id: 94, name: "Summer Beach Tote", category: "seasonal", price: 499, image: "https://i.etsystatic.com/22925020/r/il/12b734/2449057444/il_570xN.2449057444_hmx1.jpg" },
    { id: 95, name: "Thanksgiving Centerpiece", category: "seasonal", price: 38, image: "https://i.ytimg.com/vi/QW2oGC-PJ8Q/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCYyMarY6qK7rrfONx6QFu3W16W_w" },
    { id: 96, name: "Amigurumi Heart", category: "seasonal", price: 199, image: "https://www.crochet365knittoo.com/wp-content/uploads/2023/01/amigurumi-hearts-better.jpg" },
    { id: 97, name: "Winter Mittens Set", category: "seasonal", price: 399, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpryippOeSelahINceK5JwN_bp9ykHPczdoA&s" },
    { id: 98, name: "4th of July Wreath", category: "seasonal", price: 1320, image: "https://www.anniesattic.com/media/catalog/product/0/1/0100403000007_yc05766_patriotic-wreath-crochet-pattern_wsq_ls01.jpg?optimize=high&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700" },
    { id: 99, name: "Angel Tree Topper", category: "seasonal", price: 1199, image: "https://foter.com/photos/424/elegant-crochet-angel-tree-topper.jpeg?s=lbx" },
    { id: 100, name: "Leprechaun Hat Decor", category: "seasonal", price: 1100, image: "https://stringydingding.com/wp-content/uploads/2022/03/Free-leprechaun-hat-crochet-pattern-all-sizes-st-patricks-day-spring-1024x1024.jpg" },

    // Custom Crochet (8 items)
    { id: 101, name: "Custom Baby Blanket", category: "custom", price: 1399, image: "https://i.etsystatic.com/20187135/r/il/7241b3/2574798799/il_570xN.2574798799_obpq.jpg" },
    { id: 102, name: "Personalized Wedding Gift", category: "custom", price: 1200, image: "https://i.pinimg.com/736x/1a/d0/0c/1ad00ce6e04e5650fc6ea87c351ffefe.jpg" },
    { id: 103, name: "Flower bouquet", category: "custom", price: 650, image: "https://m.media-amazon.com/images/I/71oTcDuSjAL.jpg" },
    { id: 104, name: "Made-to-Order Sweater", category: "custom", price: 120, image: "https://addalilspice.shop/cdn/shop/files/CD6F9746-1063-47E7-A1FE-74BDC7F08750.jpg?v=1707570346&width=1946" },
    { id: 105, name: "Custom Color Blanket", category: "custom", price: 1200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHjWjFB3MrRfp_QrOQM0Mf_dmzbqfhGyf94A&s" },
    { id: 106, name: "Personalized Name Pillow", category: "custom", price: 1110, image: "https://m.media-amazon.com/images/I/51e2nHjvwVL.jpg" },
    { id: 107, name: "Custom Amigurumi Character", category: "custom", price: 780, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYquRynz3Evlbm35Luuh1LwOS7bYvtvkTpXw&s" },
    { id: 108, name: "Bespoke Wall Hanging", category: "custom", price: 999, image: "https://5.imimg.com/data5/SELLER/Default/2024/5/418894848/YC/EL/SG/11719350/neha-handicraft-catalogue-71.jpg" }
  ];

  const addToCart = (product) => {
    // If it's already in the cart, we don't need to do anything (optional)
    const isAlreadyInCart = cart.some(item => (item.id || item._id) === product.id);
    if (isAlreadyInCart) return;

    const updatedCart = [...cart, { ...product, quantity: 1 }];
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some(item => (item.id || item._id) === product.id);
    let updatedWishlist;
    if (exists) {
      updatedWishlist = wishlist.filter(item => (item.id || item._id) !== product.id);
    } else {
      updatedWishlist = [...wishlist, product];
    }
    setWishlist(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto mb-8 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search crochet magic..." 
              className="w-full pl-10 pr-4 py-2 border rounded-full focus:ring-2 focus:ring-purple-400 outline-none shadow-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-medium transition whitespace-nowrap ${
                  selectedCategory === cat 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => {
          const isWishlisted = wishlist.some(item => (item.id || item._id) === product.id);
          // NEW: Check if this specific product is currently in the cart
          const isInCart = cart.some(item => (item.id || item._id) === product.id);
          
          return (
            <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="relative h-60 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow hover:bg-white transition">
                  <Heart size={20} className={isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"} />
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="bg-purple-100 text-purple-600 text-xs font-bold px-2 py-1 rounded">{product.category}</span>
                </div>
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-bold text-gray-800 text-lg mb-1">{product.name}</h3>
                <p className="text-purple-600 font-bold text-xl mb-4">₹{product.price}</p>
                
                {/* PERSISTENT BUTTON STATE */}
                <button 
                  onClick={() => addToCart(product)}
                  className={`mt-auto w-full py-3 rounded-xl transition flex items-center justify-center gap-2 font-semibold ${
                    isInCart 
                      ? 'bg-green-100 text-green-700 border border-green-200 cursor-default' 
                      : 'bg-gray-900 text-white hover:bg-purple-600 shadow-md'
                  }`}
                >
                  {isInCart ? (
                    <>
                      <CheckCircle size={18} /> GO TO CART
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-xl">No items found matching your selection.</p>
          <button onClick={() => setSelectedCategory('all')} className="text-purple-600 underline mt-2">Clear filters</button>
        </div>
      )}
    </div>
  );
};

export default CrochetStore;