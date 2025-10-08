import React, { Component } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';
import { style } from './mystyle';

class ruangan extends Component {
  constructor(props) {
    super(props);
    this.state = {
      kodeRuangan: '',
      namaRuangan: '',
      listData: [],
      idUpdate: null,
    };
    this.url = 'http://192.168.56.220/crudreact/API.php';
  }

  componentDidMount() {
    this.ambilData();
  }

  async ambilData() {
    await fetch(this.url)
      .then(response => response.json())
      .then(json => {
        console.log('Hasil yang didapat:', JSON.stringify(json.data.result));
        this.setState({ listData: json.data.result });
      })
      .catch(error => {
        console.log(error);
      });
  }

  klikSimpan() {
    if (this.state.kodeRuangan == '' || this.state.namaRuangan == '') {
      alert('Silahkan masukkan kode ruangan dan nama ruangan');
    } else {
      let urlAksi = '';
      if (this.state.idUpdate) {
        urlAksi = this.url + '/?op=update&id=' + this.state.idUpdate;
      } else {
        urlAksi = this.url + '/?op=create';
      }

      fetch(urlAksi, {
        method: 'post',
        headers: {
          'Content-type': 'application/x-www-form-urlencoded',
        },
        body:
          'kodeRuangan=' +
          this.state.kodeRuangan +
          '&namaRuangan=' +
          this.state.namaRuangan,
      })
        .then(response => response.json())
        .then(json => {
          this.setState({ kodeRuangan: '' });
          this.setState({ namaRuangan: '' });
          this.setState({ idUpdate: null });
          this.ambilData();
        });
    }
  }

  async klikDelete(id) {
    await fetch(this.url + '/?op=delete&id=' + id)
      .then(response => response.json())
      .then(json => {
        alert('Data berhasil dihapus...');
        this.ambilData();
      })
      .catch(error => {
        console.log(error);
      });
  }

  async klikEdit(id) {
    await fetch(this.url + '/?op=detail&id=' + id)
      .then(response => response.json())
      .then(json => {
        this.setState({
          kodeRuangan: json.data.result[0].kodeRuangan,
          namaRuangan: json.data.result[0].namaRuangan,
          idUpdate: id,
        });
      });
  }

  render() {
    return (
      <ScrollView>
        <View style={style.viewWrapper}>
          <View style={style.viewData}>
            {this.state.listData.map((val, index) => (
              <View style={style.viewList} key={index}>
                <Text style={style.textListKode}>
                  {val.id} {val.namaRuangan}
                </Text>

                <Text
                  style={style.textListEdit}
                  onPress={() => this.klikEdit(val.id)}
                >
                  Edit
                </Text>

                <Text
                  style={style.textListDelete}
                  onPress={() => this.klikDelete(val.id)}
                >
                  Delete
                </Text>
              </View>
            ))}
          </View>

          <View style={style.viewForm}>
            <TextInput
              style={style.textInput}
              placeholder="Masukkan Kode Ruangan"
              value={this.state.kodeRuangan}
              onChangeText={text => this.setState({ kodeRuangan: text })}
            />

            <TextInput
              style={style.textInput}
              placeholder="Masukkan Nama Ruangan"
              value={this.state.namaRuangan}
              onChangeText={text => this.setState({ namaRuangan: text })}
            />
            <Button title="Simpan" onPress={() => this.klikSimpan()} />
          </View>
        </View>
      </ScrollView>
    );
  }
}

export default ruangan;
