import { Image, Pressable, StyleSheet, View } from "react-native"
import { Dimensions } from "react-native"

const {width}= Dimensions.get("window")

export function Footer({navigation}:any){

    return(
  <View style={s.footer}>
    <Pressable style={s.walletlogoview}
    onPress ={()=> navigation.navigate("WalletScreen")}
    >
    <Image 
    style={s.walletlogo}
    source={{
        uri:"data:image/png;base64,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"
    }}
    />
    </Pressable>
    <Pressable style={s.walletlogoview2}
     onPress ={() => navigation.navigate("SwapPage")}
     >
    <Image
    style={s.walletlogo2}
    source={{
        uri:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAbFBMVEUAAAD////MzMz09PRfX1+YmJju7u5hYWFcXFzq6uouLi7o6OiUlJT7+/soKCjAwMB9fX1zc3NWVlY2NjY+Pj4jIyPd3d0bGxtubm4NDQ0vLy9QUFC1tbWJiYlYWFjHx8enp6cTExNISEgcHBzeURwmAAAELUlEQVR4nO2d23biMAxFMZdQAiFQLi0FCpT//8dpF7OGm+V5sY4a5ezXPlinsi3ZkUWnQwghhBBCCCGEEEIIIYQQQgghhBDSFF7nk1n/zdoKPQZF+KG3K60t0WF50fdDNbc2RoNhuGVvbU5+XsI9L9YG5Wb4IDCsrS3KTP9RYAjv1jZl5cmD39TWRuUk4kFf0zQqMIw21nZlIzZFvxlb25WNuAcdzVLBgyEcrS3LhOTBED6tTcuD6MHQtTYtD7IHq6m1bVmQPRherW3LQkJg39q2LLRZoI+Tk7zJhKG1bVmgB5tOmzcZerARtFkgp2gjaLMHGegbQZs96H6TocBGIAusvAt0sskkBIail5vD7FcJVKEHLnV4/EaP4IgUuKgMFIYBUOHaQmAIW5jAmY1A4LedrpHCsAAJPJmswh9QMaO0EhiOIIVLM4WoipypmUJUvNj0rBTC6sZqI4G9FUrhq5HCHUqglROhtQ5jC4XQY+db8X+DMlOBbyfLEVhgjcrY/vEhe7Gqu3k51HtJX/l1VpN4liWiyvLn3cs/VOtUtZInKiT3WF5PqbVSbe6HqcTt7QlnrBRIpvJEneiMeGV1f4QrlIbZyBK1vfh4Ci+0vGg1UZ8Tx5HS4zGrtXh8Hm+kFDdWNmsxdttXKD1zTCRwil6MJsZaEzWRwKlJ3MTH1AoapYEXhTvp4qQz3AkvUTqhFkrXAPgE7l0az0/QEM/gIyUvwhO4T3G8QikNhydwe1mi1o6KnqgDcbyxl7goSxwpZTeJU7/OWpyI4xVKOWpCItyL/ieqQQKncz0lSzQIGjpPSBNrEX7qV3rKjV+LcgKn9PUvIVErDZcmqtY36sRaBB+m1N7jJyRig4Ze14jfksApdo3AT9To9ZRm14hE0FDabs4RLx51hrrwKxI43a4RCYmozzbalYWJtag15L3ESr0YxiCBu70tqgDlr/i1uLneaq6XOkPcg0/gOtvDZQmiCu0T11N63SlXXx/CXxb7+pC5aqOWi3u1JqrMAl06ppXASQzxpdRaCVycxMtFPZDt1EqbYnhgX8OdiUBgK6eVVR01zIni1z9ttK4Yn5BzD21QZcZWpfAhQJLHTrTeBwQq6ls9fgsVKugvrBT6f9+HezC9tRGI7BFrEi8qaL2/xXYK7oQwh2du+IY5s0P23guppzw+mnUkOiH4ENiXj50+ejq5b3nUZoE+GuYkNhkfa9B9y6M2e9D9JkMPNoI2x0FO0UbQZg8y0DeCNnvQ/SZDgY0g0crJh8CpfOnkY5NJfNvxESYST0ideFD+7OHEg3KPWC8eFJ9yu/Gg1DXCjweFWeojDv4lVpHjSmCsbsyXwMhW402g/19ufyzL9xMmbphfc+8CVZAHptxdyjkKZMN9MOf+bDL38SO1hBBCCCGEEEIIIYQQQgghhBBCCGkHfwBLxjpHt/lgSgAAAABJRU5ErkJggg=="
    }}
    />
    </Pressable>
    
   </View>
    )
}
const s= StyleSheet.create({
    walletlogo:{
        height:80,
        width: 80,
        
    },
    walletlogoview:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
       
    },
    walletlogoview2:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },

    walletlogo2:{
        height:55,
        width:55
    },
    footer:{
    position:"absolute",
    bottom: 15,
    left: 0,
    right: 0,
    height: 60,                    
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 0,
       
    }
})