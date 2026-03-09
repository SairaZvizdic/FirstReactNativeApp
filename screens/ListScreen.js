import React from "react"
import { Text, View, StyleSheet } from "react-native";

const students = [
    {
    id: 1,
    name: "saira",
    surename: "zvizdic",
    age: 20
    },
    {
    id: 2,
    name: "sara",
    surename: "spahic",
    age: 10
    },
    {
    id: 3,
    name: "tajra",
    surename: "tanaskovic",
    age: 55
    },
    {
    id: 4,
    name: "amira",
    surename: "zvizdic",
    age: 28
    }
]

export const ListScreen = () => {
    return(
        <View> 
            <Text>Lista tudenata</Text>
            <FlatList
            data = {students}
            keyExtrator = { (student) => student.id}
            renderItem = { (options) => {
                return(
                    <Text>
                       {options.index+1} {options.item.name} {options.item.surename} - {options.item.age} godina
                    </Text>
                )
            }

            }
            >

            </FlatList>
        </View>
        
    )
}





