

import { Dimensions } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Linking,
  Image,
} from "react-native";

import { Footer } from "./Footer";
const RPC = "https://api.mainnet-beta.solana.com";
const {height}= Dimensions.get("window")



export function WalletScanner({navigation}:any){
 const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);
  const [tokens, setTokens] = useState<any[]>([]);
  const [txns, setTxns] = useState<any[]>([]);

const rpc = async (method: string, params: any[]) => {
  const res = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.result;
};

const getBalance = async (addr: string) => {
  const result = await rpc("getBalance", [addr]);
  return result.value / 1_000_000_000;
};
const getTokens = async (addr: string) => {
  const result = await rpc("getTokenAccountsByOwner", [
    addr,
    { programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" },
    { encoding: "jsonParsed" },
  ]);
  return (result.value || [])
    .map((a: any) => ({
      mint: a.account.data.parsed.info.mint,
      amount: a.account.data.parsed.info.tokenAmount.uiAmount,
    }))
    .filter((t: any) => t.amount > 0);
};
const getTxns = async (addr: string) => {
  const sigs = await rpc("getSignaturesForAddress", [addr, { limit: 10 }]);
  return sigs.map((s: any) => ({
    sig: s.signature,
    time: s.blockTime,
    ok: !s.err,
  }));
};
const short = (s: string, n = 4) => `${s.slice(0, n)}...${s.slice(-n)}`;

const timeAgo = (ts: number) => {
  const s = Math.floor(Date.now() / 1000 - ts);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};
const search = async () => {
  const addr = address.trim();
  if (!addr) return Alert.alert("Enter a wallet address");

  setLoading(true);
  try {
    const [bal, tok, tx] = await Promise.all([
      getBalance(addr),
      getTokens(addr),
      getTxns(addr),
    ]);
    setBalance(bal);
    setTokens(tok);
    setTxns(tx);
  } catch (e: any) {
    Alert.alert("Error", e.message);
  }
  setLoading(false);
};
return (
  <SafeAreaView style={s.safe}>
    <ScrollView style={s.scroll}>
    <Text style={s.sty}>
        Scan Any Solana Wallet
    </Text>
    <TextInput
    onChangeText={setAddress}
    autoCapitalize="none"
    autoCorrect={false}
    placeholder="Enter your address..."
    placeholderTextColor='#999'
    style={s.input}

    />
    <TouchableOpacity style={s.btn} disabled={loading} onPress={search}>

    {loading ? (
    <ActivityIndicator color="#000" />
  ) : (
    <Text style={s.btnText}>Search</Text>
  )}

    </TouchableOpacity>

    {
      balance !== null &&(

        <View style={s.card}>
          <View style={s.row2}>

        <Text style={s.label}>SOL Balance:</Text>
        <Text style={s.balance}>{balance.toFixed(4)} SOL</Text>
        </View>
        <Text style={s.addr}>Address: {short(address.trim(), 6)}</Text>

        </View>
      )
    }

    <FlatList
    data={tokens}
    keyExtractor={(t)=>(t.mint)}
    scrollEnabled={false}
    renderItem={({item})=>(
      <View>
         <Text style={s.mint}>{short(item.mint, 6)}</Text>
         <Text style={s.amount}>{item.amount}</Text>
      </View>
    )}
    />
    {/* <TouchableOpacity style={s.btn}
  onPress={() => Linking.openURL(`https://facebook.com`)}
>
 <Text> Pressme</Text>
</TouchableOpacity> */}


  </ScrollView>
  <Footer navigation={navigation} />
   </SafeAreaView>
)
}


const s= StyleSheet.create({

    sty:{

        color:'#ffffff',
        marginLeft:10,
        marginTop:40,
        marginBottom:3,
        fontSize:18,
        fontWeight:"condensedBold",
        alignSelf:"center"
    },

    safe:{
      flex:1,
      backgroundColor: '#0a0a1a',
   
  
    },
    scroll:{
      flex:1,
      padding: 20,
      
      
    },
    input:{
      height: 50,
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 16,
      color: "#000",
      backgroundColor: "#f9f9f9",
    },
    btn: {
      flex:1,
      width:150,
      backgroundColor: "#14F195",
      padding: 14,
      borderRadius: 12,
      alignItems: "center",
      marginTop: 3,
      alignSelf:"center"
    },
    btnText:{
      fontWeight:"condensedBold"
    },
    card:{
     
      flex:1,
      justifyContent:"center",
      alignItems:"center",
      margin:10,
      borderColor:'#ccc',
      borderWidth:1,
      borderRadius:10,
      padding:10,
      shadowColor:"#ffffff",
      shadowOpacity:3,
      color:'#ffffff'
  
  
    },
    label:{
      color:'#ffffff',
      fontWeight:600
  
    },
    balance:{
      color:"#ffffff",
      fontWeight:200
  
    },
    addr:{
      color:"#ffffff",
      fontSize:13
      
    },
    row2:{
      flexDirection:"row",
      alignItems:"center",
      gap:6
    },
    mint:{
  
    },
    amount:{
  
    },
    row:{
  
    },
    check:{
      color:"#ffffff"
    },
    
 
  })
  