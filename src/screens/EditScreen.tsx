import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { editStyles } from "../styles/appStyles";

export interface EditForm{
  name: string;
  email: string;
}

export const EditScreen = () => {
  const [editForm, setEditForm] = useState<EditForm>({
    name: "",
    email: "",
  });

  const handleInputChance = (key: string, value: string) => {
    setEditForm({...editForm, [key]: value})
  };

  return (
    <ScrollView style={editStyles.container}>
      <View style={[editStyles.modeBanner]}>
        <Text style={editStyles.modeBannerText}></Text>
      </View>

      <View style={editStyles.card}>
        <Text style={editStyles.avatar}>{}</Text>

        <Text style={editStyles.label}>Nombre</Text>
        <TextInput
          style={[editStyles.input, editStyles.inputDisabled]}
          value={editForm.name}
          onChangeText={(value) => handleInputChance("name", value)}
          editable={true}
        />

        <Text style={editStyles.label}>Email</Text>
        <TextInput
          style={[editStyles.input, editStyles.inputDisabled]}
          value={editForm.email}
          onChangeText={(value) => handleInputChance("email", value)}
          editable={true}
          keyboardType="email-address"
        />

        <Text style={editStyles.label}>Carrera</Text>
        <TextInput
          style={[editStyles.input, editStyles.inputDisabled]}
          value={""}
          editable={false}
        />
        <TouchableOpacity style={editStyles.saveBtn} onPress={() => {}}>
          <Text style={editStyles.saveBtnText}>Guardar cambios</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
