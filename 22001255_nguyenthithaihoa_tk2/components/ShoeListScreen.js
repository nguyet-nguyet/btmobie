import React, { useState, useCallback } from 'react';
import {View,Text,FlatList,TouchableOpacity,StyleSheet,Alert,RefreshControl,} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { shoeService } from "../components/shoeService";

const ShoeListScreen = ({ navigation }) => {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchShoes = useCallback(async () => {
    try {
      const response = await shoeService.getAllShoes();
      if (response.status === 200) {
        setShoes(response.data);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải danh sách sản phẩm');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchShoes();
    }, [fetchShoes])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchShoes();
  }, [fetchShoes]);

  const handleDeleteShoe = useCallback((id, productName) => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa "${productName}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await shoeService.deleteShoe(id);
              if (response.status === 200) {
                Alert.alert('Thành công', 'Đã xóa sản phẩm');
                fetchShoes();
              }
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa sản phẩm');
            }
          },
        },
      ]
    );
  }, [fetchShoes]);

  const renderShoeItem = useCallback(({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>Tên:{item.name}</Text>
        <Text style={styles.text}>Mã: {item.id}</Text>
        <Text style={styles.text}>Giá: {item.price.toLocaleString('vi-VN')} VNĐ</Text>
        <Text style={styles.text}>Số lượng:{item.quantity}</Text>
        <Text style={styles.text}>Size: {item.size}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('EditShoe', { shoe: item })}
        >
          <Text style={styles.actionText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteShoe(item.id, item.name)}
        >
          <Text style={styles.actionText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  ), [handleDeleteShoe, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
      <Text style={styles.title}>DANH SÁCH SẢN PHẨM</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddShoe')}
        >
          <Text style={styles.addButtonText}>+ Thêm mới</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={shoes}
        renderItem={renderShoeItem}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

export default ShoeListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
    borderBottomWidth:2,
  },
  title: { fontSize: 17, fontWeight: "bold", color: "#333", justifyContent: "center", marginTop: -30},
  addButton: {
    backgroundColor: "blue",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom:20,
  },
  addButtonText: { color: "white", fontWeight: "bold" },
  card: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#f8f8f8',
  borderRadius: 12,
  padding: 12,
  marginVertical: 6,
},
  name: { fontSize: 15, fontWeight: "bold", color: "#000" },
  text: { fontSize: 13, color: "#888" },
  
  actions: {
  flexDirection: 'row',
  justifyContent: "flex-end",
  marginTop: 70,
  gap: 15,
},

  editButton: {
  backgroundColor: '#FFD700', // vàng
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 6,
},

  deleteButton: {
    backgroundColor: "#FF3B30",
    padding: 6,
    borderRadius: 6,
  },
  actionText: { color: "#fff", fontWeight: "bold" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
});