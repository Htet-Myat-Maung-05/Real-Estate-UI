import { homes } from "@/constants/homes";
import { tags } from "@/constants/tags";
import { Ionicons, Octicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { ImageBackground, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const[activeTag, setActiveTag] =  useState<number>(tags[0].id);

  return (
    <SafeAreaView>
      <View style={{paddingHorizontal: 20}} >
        <View style={{flexDirection: "row", justifyContent: "space-between"}}>
          <TouchableOpacity style={
            {
              height: 40,
              width: 40,
              backgroundColor: "#efefef",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 25
            }
          }>
            <Octicons name="apps" size={24} />
          </TouchableOpacity>

          <TouchableOpacity style={
            {
              height: 40,
              width: 40,
              backgroundColor: "#efefef",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 25
            }
          }>
            <Octicons name="search" size={24} />
          </TouchableOpacity>
        </View>
        <View style={{marginVertical: 20}}>
          <Text style={{
            fontSize: 35,
            fontWeight: "bold",
            width: "70%"
          }}>
            Find The Perfect Home
          </Text>
          <Text style={{
            fontSize: 13,
            width: "70%"
          }}>
            Discover the best home for you
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginVertical: 10}}>
          {tags.map((tag)=>(
            <TouchableOpacity
            onPress={()=>setActiveTag(tag.id)}
             style={{
              backgroundColor: activeTag === tag.id ?  "#000000" :"#efefef" ,
              paddingVertical: 20,
              paddingHorizontal: 30,
              borderRadius: 50,
              marginRight: 10
            }} key={tag.id}>
              <Text style={{fontSize: 14, fontWeight: "500", color: activeTag === tag.id ? "#ffffff" : "#000000"}}>{tag.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={200} decelerationRate={0}>
          {homes.map((home)=>(
            <TouchableOpacity key={home.id} onPress={() => router.push(`/${home.id}?homeId=${home.id}`)} style={{
              height: 400,
              width: 350,
              marginRight: 10,
              borderRadius: 30,
              overflow: "hidden"
            }}>
              <ImageBackground source={home.image} style={{height: "100%", width:"100%"}}>
                <View style={{padding: 30, justifyContent: "space-between", height: "100%"}}>
                  <View style={{flexDirection: "row", justifyContent:"space-between"}}>
                    <Text style={{fontSize: 24,width:"60%", color: "#000000", fontWeight: "700"}}>{home.title}</Text>
                    <Text style={{fontSize: 24,width:"60%", color: "#000000", fontWeight: "700"}}>{home.price}</Text>
                  </View>
                  <View style={{flexDirection: "row", justifyContent:"space-between"}}>
                    <TouchableOpacity onPress={() => router.push(`/${home.id}?homeId=${home.id}`)} style={{backgroundColor: "#ffffff",paddingVertical: 20, paddingHorizontal: 30, borderRadius: 50}}>
                      <Text style={{fontWeight: "700", fontSize: 18}}>View Home</Text>                  
                    </TouchableOpacity>
                    <TouchableOpacity style={{backgroundColor: "#ffffff", width: 60, height: 60, borderRadius: 50, justifyContent: "center", alignItems:"center"}}>
                      <Ionicons name="bookmark-outline" size={24}/>
                    </TouchableOpacity>
                  </View>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
