import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity,ScrollView,StyleSheet,Alert,ActivityIndicator,} from"react-native";
import { shoeService } from "../components/shoeService";

const EditShoeScreen = ({ route, navigation }) => {
  const { shoe } = route.params;

  // Dữ liệu ban đầu từ sản phẩm được chọn
  const [formData, setFormData] = useState({
    productCode: shoe?.maSanPham || "",
    productName: shoe?.tenSanPham || "",
    size: shoe?.size?.toString() || "",
    price: shoe?.giaSanPham?.toString() || "",
    quantity: shoe?.SoLuong?.toString() || "",
    description: shoe?.Mota || "",
    image: shoe?.image || "https://via.placeholder.com/150",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    if (!formData.tenSanPham || !formData.giaSanPham || !formData.size) {
      Alert.alert("Lỗi", "Vui lòng nhập đủ thông tin bắt buộc!");
      return;
    }

    setLoading(true);
    try {
      const response = await shoeService.updateShoe(shoe.id, formData);
      if (response.status === 200) {
        Alert.alert("Thành công", "Đã cập nhật sản phẩm!", [
          {
            text: "OK",
            onPress: () => navigation.navigate("ShoeList"), // 🔁 Trở về danh sách
          },
        ]);
      } else {
        Alert.alert("Lỗi", "Không thể cập nhật sản phẩm!");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Lỗi", "Đã xảy ra lỗi khi lưu sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>CHỈNH SỬA SẢN PHẨM</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Mã sản phẩm</Text>
        <TextInput
          style={styles.input}
          value={formData.maSanPham}
          onChangeText={(text) => handleInputChange("productCode", text)}
          placeholder="Nhập mã sản phẩm"
        />

        <Text style={styles.label}>Tên sản phẩm *</Text>
        <TextInput
          style={styles.input}
          value={formData.tenSanPham}
          onChangeText={(text) => handleInputChange("productName", text)}
          placeholder="Nhập tên sản phẩm"
        />

        <Text style={styles.label}>Size *</Text>
        <TextInput
          style={styles.input}
          value={formData.size}
          onChangeText={(text) => handleInputChange("size", text)}
          placeholder="VD: M, L, XL"
        />

        <Text style={styles.label}>Giá *</Text>
        <TextInput
          style={styles.input}
          value={formData.giaSanPham}
          onChangeText={(text) => handleInputChange("price", text)}
          placeholder="Nhập giá (VNĐ)"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Số lượng</Text>
        <TextInput
          style={styles.input}
          value={formData.SoLuong}
          onChangeText={(text) => handleInputChange("quantity", text)}
          keyboardType="numeric"
          placeholder="Nhập số lượng"
        />

        <Text style={styles.label}>Mô tả</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={formData.Mota}
          onChangeText={(text) => handleInputChange("description", text)}
          multiline
        />

        <TouchableOpacity
          style={[styles.saveButton, loading && styles.disabled]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.saveButtonText}>LƯU</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default EditShoeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 16,
    color: "#333",
  },
  form: { marginTop: 10 },
  label: { fontSize: 16, fontWeight: "500", marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
  },
  saveButton: {
    backgroundColor: "#28A745",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 25,
    alignItems: "center",
  },
  saveButtonText: { color: "white", fontWeight: "bold", fontSize: 16 },
  disabled: { backgroundColor: "#9ed7b6" },
});
