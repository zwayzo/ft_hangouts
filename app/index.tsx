import { Text, View, StyleSheet, Alert, Image, TouchableOpacity, TouchableWithoutFeedback, TouchableHighlight, TouchableNativeFeedback, Button } from "react-native";
export default function Index() {

  const handlePress = () => console.log("button pressed")
  const hanndelYes = () => alert("You pressed YES")
  const hanndelNO = () => alert("You pressed NO")


  return (
    <View style={styles.container}>
      <Text >Hello</Text>
      {/* <TouchableHighlight onPress={() => console.log('image tapped')}> */}
      {/* <View style={styles.box} ></View> */}
      <Button 
      color="orange"
      title="Click me" 
      onPress={() => Alert.alert("My title", "My message", [
        {text:"yes", onPress: hanndelYes },
        {text:"no", onPress: () => {hanndelNO()}},
      ])} />
      {/* </TouchableHighlight> */}
    </View>
  )
} 

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:"white",
    alignItems: "center",
    justifyContent: "center"
  },
  box: {
  width:500,
  height: 70,
  backgroundColor: "dodgerblue"
  }
})
