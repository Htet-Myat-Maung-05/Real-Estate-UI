import { amenities } from "@/constants/amenities";
import { homes } from "@/constants/homes";
import { Feather, Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
    ImageBackground,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Detail = () => {
  const { homeId } = useLocalSearchParams();

  if (!homeId) return null;
  const homeInfo = homes.find((h) => h.id.toString() === homeId);

  return (
    <>
      <ImageBackground source={homeInfo?.image} style={{ height: 500 }}>
        <SafeAreaView>
          <View
            style={{
              paddingHorizontal: 20,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                height: 55,
                width: 55,
                borderRadius: 50,
                overflow: "hidden",
              }}
            >
              <BlurView
                style={{
                  height: "100%",
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                tint="light"
              >
                <Ionicons name="chevron-back" size={24} />
              </BlurView>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                height: 55,
                width: 55,
                borderRadius: 50,
                overflow: "hidden",
              }}
            >
              <BlurView
                style={{
                  height: "100%",
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                tint="light"
              >
                <Feather name="box" size={24} />
              </BlurView>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>

      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 35,
          marginTop: -90,
          borderRadius: 45,
          backgroundColor: "#ffffff",
        }}
      >
        <TouchableOpacity
          style={{
            position: "absolute",
            height: 70,
            width: 70,
            backgroundColor: "#ffffff",
            alignItems: "center",
            justifyContent: "center",
            right: 40,
            top: -30,
            borderWidth: 5,
            borderColor: "#ffffff",
            borderRadius: 60,
          }}
        >
          <Ionicons name="bookmark-outline" size={24} />
        </TouchableOpacity>

        <View>
          <Text style={{ fontSize: 32, fontWeight: "700", width: "70%" }}>
            {homeInfo?.title}
          </Text>
          <Text style={{ fontSize: 16, color: "#656565", marginVertical: 10 }}>
            {homeInfo?.location}
          </Text>
          <Text style={{ fontSize: 14, color: "#656565" }} numberOfLines={4}>
            {homeInfo?.description}
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginVertical: 20 }}
          >
            {amenities.map((item) => (
              <View
                key={item.id}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingVertical: 10,
                  paddingHorizontal: 20,
                  backgroundColor: "#efefef",
                  marginRight: 15,
                  borderRadius: 20,
                }}
              >
                <Ionicons name={item.icon} size={24} />
                <Text style={{ fontSize: 12, marginLeft: 10 }}>
                  {item.name}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
      <View  style={{paddingHorizontal: 20, position: "absolute", zIndex: 2, bottom: 30, }}>
            <View style={{flexDirection: "row", justifyContent: "space-between", width:"100%"}}>
                <View>
                    <Text style={{fontSize: 24, fontWeight: "700"}}>{homeInfo?.price}</Text>
                    <Text style={{fontSize: 16, color: "#656565"}}>Per month with Tax</Text>
                </View>
                <TouchableOpacity style={{backgroundColor: "#000000", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 40}}>
                    <Text style={{color: "#ffffff", fontSize: 20, fontWeight: "600"}}>Book Now !</Text>
                </TouchableOpacity>
            </View>
      </View>
    </>
  );
};

export default Detail;
