import React from 'react';
import { View, Text, Image } from 'react-native';
import {styles} from './LogoStyle';

const LOGO_IMG =
    require('../../../assets/senha.png');

export function Logo() {
    <view style={styles.titulo}>
        <text>Gerador de Senha</text>
        <image style={styles.imagem}source={LOGO_IMG} />
    </view>
}