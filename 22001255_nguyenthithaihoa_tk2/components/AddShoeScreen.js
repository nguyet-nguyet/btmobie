import React, { useState } from 'react';
import {View,Text,TextInput,TouchableOpacity,ScrollView,StyleSheet,Alert,ActivityIndicator} from'react-native';
import { shoeService } from  "../components/shoeService";

const AddShoeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productCode: '',
    productName: '',
    size: '',
    price: '',
    quantity: '',
    description: '',
    image: 'https://via.placeholder.com/150'
  });

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
  // Validation
  if (!formData.productCode || !formData.productName || !formData.size || 
      !formData.price || !formData.quantity) {
    Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin bắt buộc');
    return;
  }

  setLoading(true);
  try {
    const newShoe = {
      id: formData.productCode,
      name: formData.productName,
      size: formData.size,
      price: parseInt(formData.price),
      quantity: parseInt(formData.quantity),
      description: formData.description,
      image: formData.image
    };

    const response = await shoeService.createShoe(newShoe);
    console.log('Thêm sản phẩm:', response);

    // Hiển thị thông báo bất kể status là gì
    Alert.alert('Thành công', 'Đã thêm sản phẩm mới', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  } catch (error) {
    console.error('Lỗi khi thêm sản phẩm:', error);
    Alert.alert('Lỗi', 'Không thể thêm sản phẩm');
  } finally {
    setLoading(false);
  }
};


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>THÊM SẢN PHẨM MỚI</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Mã sản phẩm *</Text>
        <TextInput
          style={styles.input}
          value={formData.productCode}
          onChangeText={(text) => handleInputChange('productCode', text)}
          placeholder="Nhập mã sản phẩm"
        />
        
        <Text style={styles.label}>Tên sản phẩm *</Text>
        <TextInput
          style={styles.input}
          value={formData.productName}
          onChangeText={(text) => handleInputChange('productName', text)}
          placeholder="Nhập tên sản phẩm"
        />
        <Text style={styles.label}>Size *</Text>
        <TextInput
          style={styles.input}
          value={formData.size}
          onChangeText={(text) => handleInputChange('size', text)}
          placeholder="Nhập sizes = ['S', 'M', 'L', 'XL', 'XXL']"
        />
        <Text style={styles.label}>Giá (VND) *</Text>
        <TextInput
          style={styles.input}
          value={formData.price}
          onChangeText={(text) => handleInputChange('price', text)}
          placeholder="Nhập giá sản phẩm"
        />
        <Text style={styles.label}>Số lượng *</Text>
        <TextInput
          style={styles.input}
          value={formData.quantity}
          onChangeText={(text) => handleInputChange('quantity', text)}
          placeholder="Nhập số lượng"
        />

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.submitButtonText}>THÊM SẢN PHẨM</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
export default AddShoeScreen;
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
  submitButton: {
  backgroundColor: "#4CAF50",
  paddingVertical: 14,
  borderRadius: 10,
  marginTop: 25,
  alignItems: "center",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 3,
  elevation: 4,
},
submitButtonDisabled: {
  backgroundColor: "#A5D6A7",
},

  submitButtonText: { color: "white", fontWeight: "bold", fontSize: 16 },
  disabled: { backgroundColor: "#99caff" },
});