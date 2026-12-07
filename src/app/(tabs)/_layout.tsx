// // import { Ionicons } from '@expo/vector-icons';
// import { Tabs } from 'expo-router';
// export default function TabLayout() {
//     return (
//         <Tabs>
//             <Tabs.Screen
//                 name="Home"
//                 options={{
//                 title: 'Home',
//                 // tabBarIcon:({color,size})=>(<Ionicons name='home' size={size} color={color}/>),
//                 }}
//             />
//             <Tabs.Screen
//                 name="TimeTable"
//                 options={{
//                 title: 'TimeTable',
//                 // tabBarIcon:({color,size})=>(<Ionicons name='Person' size={size} color={color}/>),
//                 }}
//             />
//             <Tabs.Screen
//                 name="Pnpmrofile"
//                 options={{
//                 title: 'Profile',
//                 // tabBarIcon:({color,size})=>(<Ionicons name='Calender' size={size} color={color}/>),
//                 }}
//             />
//         </Tabs>
//     );
// }
import { Tabs } from 'expo-router';
export default function TabLayout(){
    return(
        <Tabs>
            <Tabs.Screen name="Home"/>
            <Tabs.Screen name="Profile"/>
            <Tabs.Screen name="TimeTable"/>
        </Tabs>
    )
}