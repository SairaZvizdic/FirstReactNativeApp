import React from "react"
import { Text, View, StyleSheet } from "react-native";

const movies = [
    {
    id: 1,
    name: "Mission Impossible",
    genre: "action",
    review: 5/5
    },
    {
    id: 2,
    name: "Scream",
    genre: "horror",
    review: 3/5
    },
    {
    id: 3,
    name: "Lord of Rings",
    genre: "fantasy",
    review: 4/5
    },
    {
    id: 4,
    name: "King Kong",
    genre: "action",
    review: 5/5
    }
]

export const MovieScreen = () => {
    return(
        <View> 
            <Text>Lista filmova</Text>
            <FlatList
            data = {movies}
            keyExtrator = { (movie) => movie.id}
            renderItem = { (options) => {
                return(
                    <Text style= {styles.info}>
                       {options.index+1} {options.item.name}, Genre: {options.item.genre} - review: {options.item.review} !
                    </Text>
                )
            }

            }
            >

            </FlatList>
        </View>
        
    )
}


const styles = StyleSheet.create({
  info:{
    color: "red"
  }
});




