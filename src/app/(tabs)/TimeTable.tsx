// Sectionlist
import { SectionList, StyleSheet, Text, View } from 'react-native';
export default function TimeTable(){
    const timetable=[
        {title:'Monday',data:[{subject:'Programming',time:'9:00 AM',room:"Room 9"},
            {subject:'Mobile App',time:"10 AM",room:"Room 9"},
            {subject:'Statistics',time:"11 AM",room:"Room 9"}
        ]},
         {title:'Tuesday',data:[{subject:'AP',time:'9:00 AM',room:"Room 9"},
            {subject:'THQ',time:"10 AM",room:"Room 9"}
        ]},
         {title:'Wednesday',data:[{subject:'Database',time:'9:00 AM',room:"Room 9"},
            {subject:'English',time:"10 AM",room:"Room 9"},
            {subject:'Automata',time:"11 AM",room:"Room 9"}
        ]}
    ];
    return(
        <View style={styles.container}>
            <Text style={styles.Text}>Weekly Class Timetable</Text>
            <SectionList
                sections={timetable}
                keyExtractor={(item,index)=>item.subject+index}
                renderSectionHeader={({section})=>(
                    <Text style={styles.Text2}>
                        {section.title}({section.data.length})
                    </Text>     
                )}
                renderItem={({item})=>(
                    <View style={styles.view}>
                        <Text style={styles.text3}>Subject:{item.subject}</Text>
                        <Text>Time:{item.time}</Text>
                        <Text>Room:{item.room}</Text>
                    </View>    
                
                )}
            />

        </View>
    );
}
const styles=StyleSheet.create({
    container:{
        flex:1,
        padding:20
    },
    Text:{
        fontSize:26,
        fontWeight:'bold'
    },
    Text2:{
        fontSize:22,
        fontWeight:'bold',
        backgroundColor:'white',
        padding:20,
        marginTop:10
    },
    view:{
        padding:12,
        marginVertical:5,
        backgroundColor:'#112a45',
        borderRadius:8
    },
    text3:{
        fontSize:18,
        fontWeight:'bold'
    }
})