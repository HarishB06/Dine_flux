import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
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

export default function AdminScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('orders'); 
  const [allOrders, setAllOrders] = useState<any[]>([]);
  const [outOfStockIds, setOutOfStockIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDataFromCloud();
  }, []);

  const fetchDataFromCloud = async () => {
    setLoading(true);
    try {
      const { data: orderData, error: orderError } = await supabase
        .from('live_orders')
        .select('*')
        .order('id', { ascending: false }); 
      
      if (orderError) throw orderError;
      if (orderData) setAllOrders(orderData);

      const { data: stockData, error: stockError } = await supabase
        .from('menu_stock')
        .select('*')
        .eq('is_out_of_stock', true); 

      if (stockError) throw stockError;
      if (stockData) {
        const outIds = stockData.map(item => item.food_id);
        setOutOfStockIds(outIds);
      }
    } catch (error) {
      console.log("Database fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsDelivered = async (orderId: string) => {
    try {
      const { error } = await supabase
        .from('live_orders')
        .update({ status: 'Delivered' })
        .eq('id', orderId);

      if (error) throw error;

      setAllOrders(prev => prev.map(o => 
        o.id === orderId ? { ...o, status: 'Delivered' } : o
      ));
      Alert.alert("Success", `Order ${orderId} has been moved to History!`);
    } catch (error) {
      Alert.alert("Error", "Could not update order status in cloud.");
    }
  };

  const toggleStock = async (itemId: string) => {
    let newStock = [...outOfStockIds];
    const isCurrentlyOut = newStock.includes(itemId);
    
    if (isCurrentlyOut) {
      newStock = newStock.filter(id => id !== itemId); 
    } else {
      newStock.push(itemId); 
    }
    setOutOfStockIds(newStock);

    try {
      const { error } = await supabase
        .from('menu_stock')
        .upsert({ food_id: itemId, is_out_of_stock: !isCurrentlyOut }, { onConflict: 'food_id' });

      if (error) throw error;
    } catch (error) {
      Alert.alert("Database Error", "Failed to update stock in cloud.");
      fetchDataFromCloud(); 
    }
  };

  const liveOrders = allOrders.filter(o => o.status !== 'Delivered');
  const historyOrders = allOrders.filter(o => o.status === 'Delivered');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Admin Cloud Dashboard ☁️</Text>
        <TouchableOpacity onPress={fetchDataFromCloud} style={{ padding: 5 }}>
          <Ionicons name="refresh" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tabBtn, activeTab === 'orders' && styles.activeTab]} onPress={() => setActiveTab('orders')}>
          <Text style={[styles.tabText, activeTab === 'orders' && styles.activeTabText]}>Live</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabBtn, activeTab === 'history' && styles.activeTab]} onPress={() => setActiveTab('history')}>
          <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabBtn, activeTab === 'menu' && styles.activeTab]} onPress={() => setActiveTab('menu')}>
          <Text style={[styles.tabText, activeTab === 'menu' && styles.activeTabText]}>Stock</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#cb202d" />
          <Text style={{ marginTop: 10, color: '#6b7280' }}>Loading Cloud Data...</Text>
        </View>
      ) : (
        <>
          {(activeTab === 'orders' || activeTab === 'history') && (
            <FlatList
              data={activeTab === 'orders' ? liveOrders : historyOrders}
              keyExtractor={(item, index) => item.id.toString()}
              contentContainerStyle={styles.listContainer}
              ListEmptyComponent={
                <Text style={styles.emptyText}>
                  {activeTab === 'orders' ? "No live orders right now!" : "No delivered orders yet!"}
                </Text>
              }
              renderItem={({ item }) => (
                <View style={styles.orderCard}>
                  <View style={styles.orderHeader}>
                    <Text style={styles.orderId}>{item.id}</Text>
                    <View style={[styles.statusBadge, item.status === 'Delivered' && styles.statusBadgeDelivered]}>
                      <Text style={[styles.statusText, item.status === 'Delivered' && styles.statusTextDelivered]}>{item.status}</Text>
                    </View>
                  </View>
                  <View style={styles.divider} />
                  <Text style={styles.customerEmail}>👤 {item.user_email}</Text>
                  <Text style={styles.itemsText}>🍔 {item.items}</Text>
                  <View style={styles.footerRow}>
                    <Text style={styles.dateText}>📅 {item.date}</Text>
                    <Text style={styles.totalText}>₹{item.total}</Text>
                  </View>

                  {activeTab === 'orders' && (
                    <TouchableOpacity style={styles.deliverBtn} onPress={() => markAsDelivered(item.id)}>
                      <Text style={styles.deliverBtnText}>Mark as Delivered</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            />
          )}

          {activeTab === 'menu' && (
            <FlatList
              data={DUMMY_FOOD}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContainer}
              renderItem={({ item }) => {
                const isOutOfStock = outOfStockIds.includes(item.id);
                return (
                  <View style={styles.menuCard}>
                    {/* 🔥 Local Image Tag without URI */}
                    <Image source={item.image} style={styles.menuImage} />
                    <View style={styles.menuInfo}>
                      <Text style={styles.menuName}>{item.name}</Text>
                      <Text style={styles.menuPrice}>₹{item.price}</Text>
                    </View>
                    <View style={styles.stockToggle}>
                      <Text style={[styles.stockLabel, isOutOfStock ? styles.outStockColor : styles.inStockColor]}>
                        {isOutOfStock ? 'Out of Stock' : 'Available'}
                      </Text>
                      <Switch
                        trackColor={{ false: "#fca5a5", true: "#86efac" }}
                        thumbColor={isOutOfStock ? "#ef4444" : "#22c55e"}
                        value={!isOutOfStock} 
                        onValueChange={() => toggleStock(item.id)}
                      />
                    </View>
                  </View>
                );
              }}
            />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#111827', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20 },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  
  tabContainer: { flexDirection: 'row', backgroundColor: '#e5e7eb', padding: 5, margin: 15, borderRadius: 12, elevation: 1 },
  tabBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
  activeTab: { backgroundColor: '#111827' },
  tabText: { fontSize: 14, fontWeight: 'bold', color: '#6b7280' },
  activeTabText: { color: '#fff' },

  listContainer: { paddingHorizontal: 15, paddingBottom: 40 },
  emptyText: { textAlign: 'center', marginTop: 30, color: '#6b7280', fontStyle: 'italic', fontSize: 16 },
  
  orderCard: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 15, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  orderId: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  statusBadge: { backgroundColor: '#fef3c7', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  statusText: { color: '#d97706', fontWeight: 'bold', fontSize: 12 },
  statusBadgeDelivered: { backgroundColor: '#dcfce7' },
  statusTextDelivered: { color: '#16a34a' },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginBottom: 10 },
  customerEmail: { fontSize: 14, color: '#374151', fontWeight: '600', marginBottom: 8 },
  itemsText: { fontSize: 14, color: '#4b5563', marginBottom: 15, lineHeight: 22 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  dateText: { fontSize: 12, color: '#9ca3af' },
  totalText: { fontSize: 18, fontWeight: 'bold', color: '#16a34a' },
  
  deliverBtn: { backgroundColor: '#16a34a', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 15 },
  deliverBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },

  menuCard: { flexDirection: 'row', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, alignItems: 'center', elevation: 2 },
  menuImage: { width: 50, height: 50, borderRadius: 10, marginRight: 15 },
  menuInfo: { flex: 1 },
  menuName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  menuPrice: { fontSize: 14, color: '#6b7280' },
  stockToggle: { alignItems: 'flex-end' },
  stockLabel: { fontSize: 10, fontWeight: 'bold', marginBottom: 5 },
  inStockColor: { color: '#16a34a' },
  outStockColor: { color: '#ef4444' }
});