import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { useCart } from '../context/CartContext';

// 🔥 Supabase Cloud Database Import
import { supabase } from '../context/supabase';

// 🍔 FULL 60 ITEMS - LOCAL PHOTOS
const DUMMY_FOOD = [
  { id: '1', name: 'Mutton Biryani', price: 300, category: 'South Indian', image: require('../assets/images/mutton_biriyani.jpg'), description: 'Authentic seeraga samba mutton biryani.' },
  { id: '2', name: 'Chicken Biryani', price: 250, category: 'South Indian', image: require('../assets/images/chicken_biriyani.jpg'), description: 'Spicy and flavorful basmati chicken biryani.' },
  { id: '3', name: 'Idli Sambar', price: 60, category: 'South Indian', image: require('../assets/images/idli_sambar.jpg'), description: 'Soft fluffy idlis served with hot sambar and chutney.' },
  { id: '4', name: 'Masala Dosa', price: 80, category: 'South Indian', image: require('../assets/images/masal_dosa.jpg'), description: 'Crispy dosa stuffed with potato masala.' },
  { id: '5', name: 'Ghee Roast', price: 100, category: 'South Indian', image: require('../assets/images/ghee_roast.jpg'), description: 'Crispy, paper-thin dosa roasted in pure ghee.' },
  { id: '6', name: 'Ven Pongal', price: 70, category: 'South Indian', image: require('../assets/images/ven_pongal.jpg'), description: 'Traditional rice and lentil dish with pepper and cumin.' },
  { id: '7', name: 'Medhu Vada', price: 40, category: 'South Indian', image: require('../assets/images/medu_vada.jpg'), description: 'Crispy deep-fried lentil donuts.' },
  { id: '8', name: 'Appam & Stew', price: 120, category: 'South Indian', image: require('../assets/images/appam_stew.jpg'), description: 'Soft lace hoppers with creamy coconut milk stew.' },
  { id: '9', name: 'Kerala Parotta', price: 50, category: 'South Indian', image: require('../assets/images/kerala_parota.jpg'), description: 'Flaky, layered flatbread from Malabar.' },
  { id: '10', name: 'Beef Fry', price: 180, category: 'South Indian', image: require('../assets/images/beef_fry.jpg'), description: 'Spicy roasted beef with coconut slices and curry leaves.' },
  { id: '11', name: 'Puttu & Kadala', price: 110, category: 'South Indian', image: require('../assets/images/puttu_kadala.jpg'), description: 'Steamed rice cake with spicy black chickpea curry.' },
  { id: '12', name: 'Chettinad Chicken', price: 200, category: 'South Indian', image: require('../assets/images/cheti_chicken.jpg'), description: 'Fiery chicken curry made with fresh roasted spices.' },
  { id: '13', name: 'Karimeen Pollichathu', price: 350, category: 'South Indian', image: require('../assets/images/karimen_poli.jpg'), description: 'Pearl spot fish marinated and roasted in banana leaf.' },
  { id: '14', name: 'Mutton Chukka', price: 250, category: 'South Indian', image: require('../assets/images/mutton_chuka.jpg'), description: 'Dry roasted mutton pieces with pepper and garlic.' },
  { id: '15', name: 'Meen Kuzhambu', price: 180, category: 'South Indian', image: require('../assets/images/meen_kuzhambu.jpg'), description: 'Traditional Tamil Nadu style spicy fish curry.' },
  { id: '16', name: 'Kothu Parotta', price: 130, category: 'South Indian', image: require('../assets/images/kothu_parota.jpg'), description: 'Minced parotta cooked with egg, meat, and salna.' },
  { id: '17', name: 'Idiyappam & Paaya', price: 150, category: 'South Indian', image: require('../assets/images/idi_paya.jpg'), description: 'String hoppers served with rich mutton leg soup.' },
  { id: '18', name: 'Kuzhi Paniyaram', price: 70, category: 'South Indian', image: require('../assets/images/kuzhi_pani.jpg'), description: 'Savory rice and lentil dumplings.' },
  { id: '19', name: 'Nethili Fish Fry', price: 160, category: 'South Indian', image: require('../assets/images/nethili_fry.jpg'), description: 'Crispy fried anchovies marinated in spices.' },
  { id: '20', name: 'Chicken 65', price: 150, category: 'South Indian', image: require('../assets/images/chicken_six.jpg'), description: 'Classic spicy deep-fried chicken bites.' },
  { id: '21', name: 'Malabar Chicken', price: 210, category: 'South Indian', image: require('../assets/images/malabar_chick.jpg'), description: 'Rich chicken curry with coconut milk base.' },
  { id: '22', name: 'Kappa & Meen', price: 190, category: 'South Indian', image: require('../assets/images/kappa_chick.jpg'), description: 'Boiled tapioca served with spicy red fish curry.' },
  { id: '23', name: 'Erissery', price: 100, category: 'South Indian', image: require('../assets/images/err_sery.jpg'), description: 'Pumpkin and lentil curry with roasted coconut.' },
  { id: '24', name: 'Chicken Salna', price: 120, category: 'South Indian', image: require('../assets/images/chick_sal.jpg'), description: 'Thin, flavorful chicken gravy perfect for parottas.' },
  { id: '25', name: 'Ghee Rice', price: 140, category: 'South Indian', image: require('../assets/images/ghee_rice.jpg'), description: 'Aromatic kaima rice cooked with ghee and spices.' },
  { id: '26', name: 'Eral Thokku', price: 260, category: 'South Indian', image: require('../assets/images/eral_thoku.jpg'), description: 'Spicy Tamil style prawn masala.' },
  { id: '27', name: 'Avial', price: 90, category: 'South Indian', image: require('../assets/images/av_al.jpg'), description: 'Mixed vegetables cooked with coconut and yogurt.' },
  { id: '28', name: 'Pazham Pori', price: 50, category: 'South Indian', image: require('../assets/images/pazam_pori.jpg'), description: 'Sweet and crispy Kerala banana fritters.' },
  { id: '29', name: 'Full Meals (Veg)', price: 150, category: 'South Indian', image: require('../assets/images/veg_meals.jpg'), description: 'Unlimited traditional South Indian thali.' },
  { id: '30', name: 'Ada Pradhaman', price: 80, category: 'South Indian', image: require('../assets/images/ada_pradh.jpg'), description: 'Rich Kerala payasam made with jaggery and coconut milk.' },

  { id: '31', name: 'Margherita Pizza', price: 350, category: 'Foreign', image: require('../assets/images/margarita_pizza.jpg'), description: 'Classic pizza with fresh tomatoes and mozzarella cheese.' },
  { id: '32', name: 'Pepperoni Pizza', price: 450, category: 'Foreign', image: require('../assets/images/pep_roni.jpg'), description: 'Loaded with cheese and premium chicken pepperoni.' },
  { id: '33', name: 'BBQ Chicken Pizza', price: 400, category: 'Foreign', image: require('../assets/images/bbq_chik.jpg'), description: 'Topped with grilled BBQ chicken and caramelized onions.' },
  { id: '34', name: 'Classic Burger', price: 200, category: 'Foreign', image: require('../assets/images/claas_burge.jpg'), description: 'Juicy patty with melted cheddar cheese and veggies.' },
  { id: '35', name: 'Double Patty Burger', price: 280, category: 'Foreign', image: require('../assets/images/doub_patburg.jpg'), description: 'Monster burger with two smashed patties.' },
  { id: '36', name: 'Zinger Burger', price: 250, category: 'Foreign', image: require('../assets/images/zing_burg.jpg'), description: 'Crispy fried chicken breast burger.' },
  { id: '37', name: 'French Fries', price: 120, category: 'Foreign', image: require('../assets/images/french_frie.jpg'), description: 'Golden, crispy potato fries.' },
  { id: '38', name: 'Chicken Nuggets', price: 150, category: 'Foreign', image: require('../assets/images/chick_nugg.jpg'), description: 'Bite-sized crispy fried chicken pieces.' },
  { id: '39', name: 'Garlic Bread', price: 160, category: 'Foreign', image: require('../assets/images/garlic_brea.jpg'), description: 'Oven-baked bread topped with garlic butter and cheese.' },
  { id: '40', name: 'White Sauce Pasta', price: 280, category: 'Foreign', image: require('../assets/images/whie_pasta.jpg'), description: 'Creamy Alfredo pasta with mushrooms and herbs.' },
  { id: '41', name: 'Red Sauce Pasta', price: 260, category: 'Foreign', image: require('../assets/images/red_pasta.jpg'), description: 'Tangy tomato-based Arrabbiata pasta.' },
  { id: '42', name: 'Chicken Lasagna', price: 350, category: 'Foreign', image: require('../assets/images/chick_lasang.jpg'), description: 'Layered pasta baked with chicken sauce and cheese.' },
  { id: '43', name: 'Mexican Tacos', price: 220, category: 'Foreign', image: require('../assets/images/mexic_tacos.jpg'), description: 'Crispy taco shells loaded with spicy chicken and salsa.' },
  { id: '44', name: 'Chicken Burrito', price: 270, category: 'Foreign', image: require('../assets/images/chick_burr.jpg'), description: 'Mexican wrap filled with rice, beans, and meat.' },
  { id: '45', name: 'Sushi Roll (Veg)', price: 400, category: 'Foreign', image: require('../assets/images/sushii_roll.jpg'), description: 'Japanese rice rolls with avocado and cucumber.' },
  { id: '46', name: 'Spicy Ramen', price: 350, category: 'Foreign', image: require('../assets/images/spicy_ramen.jpg'), description: 'Korean style spicy noodles with boiled egg.' },
  { id: '47', name: 'English Breakfast', price: 450, category: 'Foreign', image: require('../assets/images/english_brfs.jpg'), description: 'Eggs, sausages, beans, and toasted bread.' },
  { id: '48', name: 'Pancakes & Syrup', price: 200, category: 'Foreign', image: require('../assets/images/pan_cake.jpg'), description: 'Fluffy pancakes drizzled with maple syrup.' },
  { id: '49', name: 'Belgian Waffles', price: 220, category: 'Foreign', image: require('../assets/images/belgi_waffle.jpg'), description: 'Crispy waffles served with chocolate syrup and ice cream.' },
  { id: '50', name: 'Grilled Steak', price: 480, category: 'Foreign', image: require('../assets/images/grill_steak.jpg'), description: 'Juicy chicken steak with mashed potatoes and veggies.' },

  { id: '51', name: 'Watermelon Juice', price: 80, category: 'Juices', image: require('../assets/images/water_melon.jpg'), description: 'Refreshing fresh watermelon juice.' },
  { id: '52', name: 'Mosambi Juice', price: 90, category: 'Juices', image: require('../assets/images/musam_juic.jpg'), description: 'Sweet lime juice packed with Vitamin C.' },
  { id: '53', name: 'Orange Juice', price: 100, category: 'Juices', image: require('../assets/images/orang_juice.jpg'), description: 'Freshly squeezed orange juice.' },
  { id: '54', name: 'Pineapple Juice', price: 90, category: 'Juices', image: require('../assets/images/pinap_juice.jpg'), description: 'Sweet and tangy tropical pineapple drink.' },
  { id: '55', name: 'Mango Milkshake', price: 120, category: 'Juices', image: require('../assets/images/mango_shkae.jpg'), description: 'Thick and creamy mango shake.' },
  { id: '56', name: 'Banana Smoothie', price: 110, category: 'Juices', image: require('../assets/images/bana_smoot.jpg'), description: 'Healthy banana blend with milk and honey.' },
  { id: '57', name: 'Pomegranate Juice', price: 130, category: 'Juices', image: require('../assets/images/pomo_juice.jpg'), description: 'Freshly extracted ruby red pomegranate juice.' },
  { id: '58', name: 'Grape Juice', price: 80, category: 'Juices', image: require('../assets/images/grap_juice.jpg'), description: 'Sweet black grape juice.' },
  { id: '59', name: 'Fresh Lime Soda', price: 60, category: 'Juices', image: require('../assets/images/freshli_soda.jpg'), description: 'Classic thirst quencher (Sweet or Salt).' },
  { id: '60', name: 'Tender Coconut', price: 70, category: 'Juices', image: require('../assets/images/tend_coco.jpg'), description: 'Natural and cooling elaneer.' },
];

const CATEGORIES = ['All', 'South Indian', 'Foreign', 'Juices'];

export default function MenuScreen() {
  const router = useRouter();
  const { addToCart, cartItems } = useCart() || { addToCart: () => {}, cartItems: [] };
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [outOfStockIds, setOutOfStockIds] = useState<string[]>([]);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const email = await AsyncStorage.getItem('activeUserEmail');
        if (!email) {
          router.replace('/login');
        } else {
          setIsCheckingAuth(false);
        }
      } catch (error) {
        setIsCheckingAuth(false);
      }
    };
    checkLoginStatus();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const fetchStockFromCloud = async () => {
        try {
          const { data, error } = await supabase
            .from('menu_stock')
            .select('food_id')
            .eq('is_out_of_stock', true);
            
          if (data) {
            const outIds = data.map(item => item.food_id);
            setOutOfStockIds(outIds);
          }
        } catch (err) {
          console.log("Stock fetch error:", err);
        }
      };
      fetchStockFromCloud();
    }, [])
  );

  const filteredFood = DUMMY_FOOD.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAdd = (item: any) => {
    addToCart(item);
    Toast.show({
      type: 'success',
      text1: 'Added to Cart 🛒',
      text2: `${item.name} is added successfully!`,
      position: 'bottom',
      bottomOffset: 80,
      visibilityTime: 2000,
    });
  };

  if (isCheckingAuth) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#cb202d" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/admin-login' as any)} onLongPress={() => alert('Secret Admin Door!')}>
          <Text style={styles.headerTitle}>DineFlux</Text>
        </TouchableOpacity>
        
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => router.push('/profile')} style={styles.iconBtn}>
            <Ionicons name="person-circle-outline" size={32} color="#111827" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/cart')} style={styles.cartIconContainer}>
            <Ionicons name="cart-outline" size={28} color="#111827" />
            {cartItems?.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#6b7280" style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search for your favorite dish..." 
          placeholderTextColor="#9ca3af"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.categoryWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.categoryBtn, activeCategory === cat && styles.activeCategoryBtn]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.categoryText, activeCategory === cat && styles.activeCategoryText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredFood}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.emptyText}>No dishes found!</Text>}
        renderItem={({ item }) => {
          const isOutOfStock = outOfStockIds.includes(item.id);

          return (
            <View style={[styles.card, isOutOfStock && styles.outOfStockCard]}>
              <View style={styles.cardInfo}>
                <View style={styles.vegIcon}><View style={styles.vegDot} /></View>
                <Text style={[styles.name, isOutOfStock && styles.outOfStockText]}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
                <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
              </View>
              <View style={styles.imageContainer}>
                {/* 🔥 Local Image Tag without URI */}
                <Image source={item.image} style={[styles.image, isOutOfStock && styles.outOfStockImage]} />
                
                <TouchableOpacity 
                  style={[styles.addBtn, isOutOfStock && styles.outOfStockBtn]} 
                  onPress={() => handleAdd(item)}
                  disabled={isOutOfStock}
                >
                  <Text style={[styles.addBtnText, isOutOfStock && styles.outOfStockBtnText]}>
                    {isOutOfStock ? 'OUT OF STOCK' : 'ADD'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#cb202d', letterSpacing: 1 },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  iconBtn: { padding: 2 },
  cartIconContainer: { position: 'relative', padding: 2 },
  badge: { position: 'absolute', right: -5, top: -5, backgroundColor: '#cb202d', borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#fff' },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },

  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3f4f6', marginHorizontal: 15, borderRadius: 12, paddingHorizontal: 15, height: 50, marginBottom: 15 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#111827' },
  categoryWrapper: { height: 50, marginBottom: 10 },
  categoryScroll: { paddingHorizontal: 15, gap: 10, alignItems: 'center' },
  categoryBtn: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb' },
  activeCategoryBtn: { backgroundColor: '#fef2f2', borderColor: '#cb202d' },
  categoryText: { fontSize: 14, color: '#4b5563', fontWeight: '600' },
  activeCategoryText: { color: '#cb202d' },
  listContainer: { paddingHorizontal: 15, paddingBottom: 40 },
  
  card: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  cardInfo: { flex: 1, paddingRight: 15, justifyContent: 'center' },
  vegIcon: { width: 12, height: 12, borderWidth: 1, borderColor: '#16a34a', justifyContent: 'center', alignItems: 'center', marginBottom: 5, borderRadius: 2 },
  vegDot: { width: 6, height: 6, backgroundColor: '#16a34a', borderRadius: 3 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 5 },
  price: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 },
  desc: { fontSize: 12, color: '#6b7280', lineHeight: 18 },
  imageContainer: { alignItems: 'center', position: 'relative' },
  image: { width: 120, height: 120, borderRadius: 15 },
  addBtn: { position: 'absolute', bottom: -10, backgroundColor: '#fff', paddingVertical: 8, paddingHorizontal: 25, borderRadius: 8, borderWidth: 1, borderColor: '#cb202d', elevation: 3, shadowColor: '#cb202d', shadowOpacity: 0.2, shadowRadius: 5, shadowOffset: { width: 0, height: 2 } },
  addBtnText: { color: '#cb202d', fontWeight: '900', fontSize: 16 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#6b7280' },

  outOfStockCard: { opacity: 0.6 },
  outOfStockText: { textDecorationLine: 'line-through', color: '#9ca3af' },
  outOfStockImage: { tintColor: 'gray' },
  outOfStockBtn: { backgroundColor: '#f3f4f6', borderColor: '#d1d5db', shadowOpacity: 0 },
  outOfStockBtnText: { color: '#9ca3af', fontSize: 12 }
});