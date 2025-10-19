import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import {HeaderWithBackArrow} from '../components/headers';
import colors from '../config/colors';
import fileStorage from '../config/fileStorage';
// import routes from '../navigation/routes';
import groupService from '../services/group.service';

export default function MemberRequest({navigation, route}) {
  const {params: groupData} = route;
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(0);

  useEffect(() => {
    const fetchMemberRequests = async () => {
      setLoading(1);
      groupService
        .listOfRequests(groupData.id)
        .then(res => setRequests(res.data))
        .catch(e => console.error(e.message))
        .finally(_ => setLoading(2));
    };
    fetchMemberRequests();
  }, []);

  const acceptMemberRequest = id => {
    groupService
      .acceptMemberRequest(id)
      .then(
        res =>
          res.status === 200 &&
          setRequests(prev => prev.filter(item => item.id !== id)),
      )
      .catch(e => console.error(e.message));
  };

  const rejectMemberRequest = id => {
    groupService
      .rejectMemberRequest(id)
      .then(
        res =>
          res.status === 200 &&
          setRequests(prev => prev.filter(item => item.id !== id)),
      )
      .catch(e => console.error(e.message));
  };

  const Item = ({item}) => {

    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignContent: 'center',
          borderBottomColor: '#cacaca60',
          borderBottomWidth: 1,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Image
            source={
              item?.group?.image
                ? {uri: fileStorage.baseUrl + item?.group?.image}
                : require('../assets/images/group-texture.png')
            }
            style={styles.img}
          />
          <View style={styles.item}>
            <Text style={styles.title}>@{item.user.firstName}</Text>
            <Text>requesting to join </Text>
          </View>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() => acceptMemberRequest(item.id)}
            activeOpacity={0.6}
            style={[styles.btn, {backgroundColor: colors.iondigoDye}]}>
            <Text style={{color: '#fff'}}>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => rejectMemberRequest(item.id)}
            activeOpacity={0.6}
            style={styles.btn}>
            <Text>Reject</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <>
      <View style={styles.container}>
        <HeaderWithBackArrow
          title={'Member Requests'}
          onBackButton={() => {
            navigation.goBack();
          }}
        />
      </View>
      {loading === 2 && !requests.length ? (
        <Text
          style={{
            marginVertical: 10,
            marginHorizontal: 5,
            fontSize: 16,
            textAlign: 'center',
          }}>
          There is no requests to display
        </Text>
      ) : (
        <View style={styles.listContainer}>
          <Text
            style={{
              marginVertical: 10,
              marginHorizontal: 5,
              fontSize: 16,
              textAlign: 'center',
            }}>
            New requests
          </Text>

          <FlatList
            showsVerticalScrollIndicator={false}
            data={requests}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => <Item item={item} />}
          />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#cacaca',
    borderRadius: 5,
    marginHorizontal: 4,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  btnTxt: {
    color: '#333',
  },
  container: {
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 5,
    marginTop: 15,
  },
  img: {
    backgroundColor: '#33333360',
    borderRadius: 10,
    height: 50,
    resizeMode: 'cover',
    width: 50,
  },
  item: {
    justifyContent: 'center',
    marginVertical: 8,
    paddingHorizontal: 10,
  },
  listContainer: {
    backgroundColor: '#fff',
    marginBottom: 60,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 15,
  },
});
