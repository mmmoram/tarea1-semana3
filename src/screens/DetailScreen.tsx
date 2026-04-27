import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { detailStyles } from "../styles/appStyles";

export const DetailScreen = () => {
  return (
    <ScrollView style={detailStyles.container}>
      <View style={detailStyles.hero}>
        <Text style={detailStyles.avatar}>{}</Text>
        <Text style={detailStyles.name}>{}</Text>
        <Text style={detailStyles.career}>{}</Text>
      </View>

      <View style={detailStyles.card}>
        <InfoRow label="📧 Email" value={""} />
        <InfoRow label="🎂 Edad" value={""} />
        <InfoRow label="📚 Semestre" value={""} />
        <InfoRow label="🆔 ID" value={""} />
      </View>

      <View style={detailStyles.actions}>
        <TouchableOpacity
          style={[detailStyles.btn, detailStyles.btnPrimary]}
          onPress={() => {}}
        >
          <Text style={detailStyles.btnPrimaryText}>✏️ Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[detailStyles.btn, detailStyles.btnSecondary]}
          onPress={() => {}}
        >
          <Text style={detailStyles.btnSecondaryText}>👁 Solo ver</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

interface Props {
  label: string;
  value: string;
}

export const InfoRow = ({ label, value }: Props) => {
  return (
    <View style={detailStyles.row}>
      <Text style={detailStyles.rowLabel}>{label}</Text>
      <Text style={detailStyles.rowValue}>{value}</Text>
    </View>
  );
};
