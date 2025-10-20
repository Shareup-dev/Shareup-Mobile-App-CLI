import React from 'react'
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native'
import colors from '../config/colors'
import defaultStyles from "../config/styles";
import Tab from "../components/buttons/Tab";

const FriendList = ({
    navigation,
    users,
    subTitle,
    buttonTitle,
    tabColor = colors.lighterGray,
    tabFontColor = colors.dark,
    action,
    noUsersTitle,
    noUsersSubtitle,
    noUsersAction
}) => {
    if (users.length === 0) {
        return (
            <View style={styles.noFriendsContainer}>
                <Text style={styles.noFriendsText} >{noUsersTitle}</Text>
                <TouchableOpacity
                    style={styles.addFriendsButton}
                    color={colors.LightGray}
                    onPress={() => { noUsersAction }} >
                    <Text>{noUsersSubtitle}</Text>
                </TouchableOpacity>
            </View>
        )
    }
    else {


        return (
            <View style={styles.container}>

                <FlatList
                    data={users}
                    renderItem={(item) => {
                        return (
                            <View style={[styles.friendCard, defaultStyles.lightShadow]}>
                                <View style={styles.left}>
                                    <Image style={styles.dp} source={require("../../app/assets/default-profile-picture.png")} />
                                    <View>
                                        <Text style={styles.title}>{item.item.firstName}</Text>
                                        <Text style={styles.subTitle}>{subTitle}</Text>
                                    </View>
                                </View>
                                <View style={styles.action}>

                                    <Tab style={{ borderRadius: 7, height: 35, width: 120 }}
                                        title={buttonTitle}
                                        color={tabColor}
                                        fontColor={tabFontColor}
                                        onPress={() => action(item.item)}></Tab>

                                </View>

                            </View>

                        )
                    }}
                    keyExtractor={user => Math.random().toString()}
                />
            </View>
        )
    }
}

export default FriendList
const styles = StyleSheet.create({
    actions: {
        alignItems: 'center',
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'space-around'
    },
    addFriendsButton: {
        backgroundColor: colors.LightGray,
        borderRadius: 7,
        padding: 12,
        paddingHorizontal: 40
    },
    container: {
        backgroundColor: 'white',
        flex: 1,
        padding: 15
    },
    dp: {
        height: 56,
        marginRight: 20,
        width: 56
    },
    emptyText: {
        fontSize: 18,
        marginTop: 150,
        textAlign: 'center',
    },

    friendCard: {
        alignItems: 'center',
        borderRadius: 12,
        borderWidth: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
        paddingHorizontal: 20,
        paddingVertical: 20
    },
    left: {
        alignItems: 'center',
        flexDirection: 'row',
        flex: 1,
    },
    listItem: {
        backgroundColor: colors.white,
        borderRadius: 10,
        marginBottom: 15,
        marginHorizontal: 10,
    },
    name: {
        color: colors.dark,
        fontSize: 16,
        fontWeight: '700',
    },
    noFriendsContainer: {
        alignItems: 'center',
        marginTop: 125,
    },
    noFriendsContainer: {
        alignItems: 'center',
        marginTop: 125,
    },
    noFriendsText: {
        fontSize: 25,
        marginBottom: 25
    },
    noFriendsText: {
        fontSize: 25,
        marginBottom: 25
    },
    recommendation: {
        display: 'flex',
        flexDirection: 'column'
    },
    requestBtn: {
        borderRadius: 6,
        elevation: 0,
        height: 35,
        paddingHorizontal: 1,
        padding: 1,
        shadowColor: 'red',
    },
    shadowBox: {
        backgroundColor: 'coral',
        height: 50,
        shadowColor: 'red',
    },
    subTitle: {
        fontSize: 12
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
    }
});