import React from "react"
import { Text, View, StyleSheet } from "react-native";

const studenti = [
    {
    id: 1,
    name: "saira",
    surename: "zvizdic",
    birthyear: 2012 ,
    gender: "feminine",
    city: "berlin",
    country: "germany",
    hobby: "reading",
    data: "a student in year 8"

    }
    
]

export const ChallengeScreen = () => {
    return(
        <View> 
            <Text>view of students</Text>
            <FlatList
            data = {studenti}
            keyExtrator = { (studenat) => studenat.id}
            renderItem = { (options) => {
                return(
                <View>
                    <Text style= {styles.mainheader}>
                       {options.item.name} {options.item.surename} 
                    </Text>   
                    <Text style= {styles.information}>
                        Gender: {options.item.gender}, Birth Year:{options.item.birthyear} 
                    </Text>
                    <Text style= {styles.mainheader}>Location</Text>
                    <Text style= {styles.information}>
                         Country: {options.item.country}, City:{options.item.city} 
                    </Text>
                    <Text style= {styles.mainheader}>
                        More information 
                    </Text>
                    <Text style= {styles.information}>
                        Hobby/hobbies: {options.item.hobby}, data:{options.item.data} 
                    </Text>
                </View>   
                )
            }

            }
            >

            </FlatList>
        </View>
        
    )
}

const styles = StyleSheet.create({
  mainheader:{
    fontSize: 20,
    color: "red"
  },
  information:{
    fontSize: 14
    
  }
});
