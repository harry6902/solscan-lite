import { 
    Text,
    View,
    StyleSheet,
    ScrollView,
    Image,
    TextInput,
    TouchableOpacity,
    ActivityIndicator

} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Footer } from "./Footer";
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { imgs } from "../imgs";


export function SwapPage({navigation}:any){
    type CoinKey = keyof typeof imgs;
    const [selected, setSelected] = useState<CoinKey>("SOL");
    const [selected2, setSelected2] = useState<CoinKey>("DOGE");
    const [loading,setLoading]= useState(false);
    
    const [token1value,setTokn1value]= useState("1");
    const [token2value,setTokn2value]= useState("");
    return (
       <SafeAreaView style={s.safe}>
           <ScrollView style={s.scroll}>
        <View> 
            <Text style={s.swap}>
               Swap Tokens
            </Text>
            <View style={{gap:5}}>
            
            <View style={s.token1}>
              <View style={{width:"50%"}}>
               <View style={{flex:1,flexDirection:"row"}}>
                  <View>
                    <View style={{marginLeft:15, marginTop:4, padding:4, backgroundColor:"black", flexDirection:"row",alignItems:"center",borderRadius:13,gap:3}}>
                        <Image
                        style={{height:30,width:30}}
                        source={{
                            // uri:"data:image/jpeg;base64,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"
                            uri:imgs[selected]
                        }}
                         />
                      
                        <View style={{ justifyContent:"center", flexDirection:"row",alignItems:"center" }}>
                        <Text style={{color:"#fff"}}>{selected}</Text>
      
                        <Picker
                          style={{color:"white", height:50, width:40}}
                          selectedValue={selected}
                          dropdownIconColor={"white"}
                          onValueChange={(itemValue) => {setSelected(itemValue)  }}
                        >
                          
                          <Picker.Item label="ETH" value="ETH" color="#000"  />
                          <Picker.Item label="SOL" value="SOL" color="#000" />
                          <Picker.Item label="USDC" value="USDC" color="#000" />
                          <Picker.Item label="USDT" value="USDT" color="#000" />
                          <Picker.Item label="DOGE" value="DOGE" color="#000" />
                          <Picker.Item label="TRUMP" value="TRUMP" color="#000" />
                        </Picker>
                             </View>
                        
                    </View>

                  </View>
                
               </View>
               <View>
                <Text style={{color:"#696969",marginLeft:15, marginTop:8, padding:4}}>Balance :0.0069 {selected}</Text>
                </View>
               </View>
               <View style={{width:"50%",alignItems:"flex-start", marginTop:-15}}>
                <TextInput
                value={token1value}
                onChangeText={setTokn1value}
                style={s.input}
                />
                <Text style={{color:"#B0B0B0"}}>$499.749</Text>
               </View>
               
            </View>
            <View style={s.token1}>
              <View style={{width:"50%"}}>
               <View style={{flex:1,flexDirection:"row"}}>
                  <View>
                    <View style={{marginLeft:15, marginTop:4, padding:4, backgroundColor:"black", flexDirection:"row",alignItems:"center",borderRadius:13,gap:3}}>
                        <Image
                        style={{height:30,width:30}}
                        source={{
                            // uri:"data:image/jpeg;base64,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"
                            uri:imgs[selected2]
                        }}
                         />
                      
                        <View style={{ justifyContent:"center", flexDirection:"row",alignItems:"center" }}>
                        <Text style={{color:"#fff"}}>{selected2}</Text>
      
                        <Picker
                          style={{color:"white", height:50, width:40}}
                          selectedValue={selected2}
                          dropdownIconColor={"white"}
                          onValueChange={(itemValue) => {setSelected2(itemValue)  }}
                        >
                          
                          <Picker.Item label="ETH" value="ETH" color="#000"  />
                          <Picker.Item label="SOL" value="SOL" color="#000" />
                          <Picker.Item label="USDC" value="USDC" color="#000" />
                          <Picker.Item label="USDT" value="USDT" color="#000" />
                          <Picker.Item label="DOGE" value="DOGE" color="#000" />
                          <Picker.Item label="TRUMP" value="TRUMP" color="#000" />
                        </Picker>
                             </View>
                        
                    </View>

                  </View>
                
               </View>
               <View>
                <Text style={{color:"#696969",marginLeft:15, marginTop:8, padding:4}}>Balance :0.0069 {selected2}</Text>
                </View>
               </View>
               <View style={{width:"50%",alignItems:"flex-start", marginTop:-15}}>
                <TextInput
                value={token2value}
                onChangeText={setTokn2value}
                style={s.input}
                />
                <Text style={{color:"#B0B0B0"}}>$499.749</Text>
               </View>
               
            </View>
            </View>
              <TouchableOpacity style={s.btn} disabled={loading} onPress={()=>{console.log("Hii")}}>
            
                {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={s.btnText}>Search</Text>
              )}
            
                </TouchableOpacity>

        </View>
        </ScrollView>
        <Footer navigation={navigation} />
        </SafeAreaView>
    )
}


const s=StyleSheet.create({

    safe:{
        flex:1,
        backgroundColor: '#000000',
     
    
    },
      scroll:{
        padding:16,
        backgroundColor: '#000000'
    },
    swap:{
        fontSize:22,
        color:"white"
    },
    token1:{
        height:110,
        borderRadius:10,
        padding:10,
        backgroundColor: '#1F1F1F',
        flexDirection:"row",
        alignItems:"center"
        
    },
    input:{
        color:"white",
        fontSize:40,
        fontWeight:600,
        
    },
    btn: {
        flex:1,
        backgroundColor: "#14F195",
        padding: 14,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 3,
       
      },
      btnText:{
        fontWeight:"condensedBold"
      },
})