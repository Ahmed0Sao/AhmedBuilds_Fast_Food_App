import {View, Text} from 'react-native'
import {Slot, Redirect} from "expo-router";

const _Layout = () => {
    const isAuth = false;
    if(!isAuth) return <Redirect href={"/sign-in"}/>
    return (
        <Slot />) //render the rest of content as it is
}
export default _Layout
