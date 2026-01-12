import {Redirect, Slot} from 'expo-router'

const TabsLayout = () => {
    const isAuth = true;

    if(!isAuth){
        return (
            <Redirect href={'/sign-in'} />
        )
    }
    return <Slot />

}
export default TabsLayout
