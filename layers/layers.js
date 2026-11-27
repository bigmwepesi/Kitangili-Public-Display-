var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_MashambaSafi_1 = new ol.format.GeoJSON();
var features_MashambaSafi_1 = format_MashambaSafi_1.readFeatures(json_MashambaSafi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MashambaSafi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MashambaSafi_1.addFeatures(features_MashambaSafi_1);
var lyr_MashambaSafi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MashambaSafi_1, 
                style: style_MashambaSafi_1,
                popuplayertitle: 'Mashamba Safi',
                interactive: true,
                title: '<img src="styles/legend/MashambaSafi_1.png" /> Mashamba Safi'
            });
var format_Migogoro_2 = new ol.format.GeoJSON();
var features_Migogoro_2 = format_Migogoro_2.readFeatures(json_Migogoro_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Migogoro_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Migogoro_2.addFeatures(features_Migogoro_2);
var lyr_Migogoro_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Migogoro_2, 
                style: style_Migogoro_2,
                popuplayertitle: 'Migogoro',
                interactive: true,
                title: '<img src="styles/legend/Migogoro_2.png" /> Migogoro'
            });
var format_Mpango_wa_matumizi_ya_Ardhi_3 = new ol.format.GeoJSON();
var features_Mpango_wa_matumizi_ya_Ardhi_3 = format_Mpango_wa_matumizi_ya_Ardhi_3.readFeatures(json_Mpango_wa_matumizi_ya_Ardhi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mpango_wa_matumizi_ya_Ardhi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mpango_wa_matumizi_ya_Ardhi_3.addFeatures(features_Mpango_wa_matumizi_ya_Ardhi_3);
var lyr_Mpango_wa_matumizi_ya_Ardhi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mpango_wa_matumizi_ya_Ardhi_3, 
                style: style_Mpango_wa_matumizi_ya_Ardhi_3,
                popuplayertitle: 'Mpango_wa_matumizi_ya_Ardhi',
                interactive: true,
                title: '<img src="styles/legend/Mpango_wa_matumizi_ya_Ardhi_3.png" /> Mpango_wa_matumizi_ya_Ardhi'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_MashambaSafi_1.setVisible(true);lyr_Migogoro_2.setVisible(true);lyr_Mpango_wa_matumizi_ya_Ardhi_3.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_MashambaSafi_1,lyr_Migogoro_2,lyr_Mpango_wa_matumizi_ya_Ardhi_3];
lyr_MashambaSafi_1.set('fieldAliases', {'PID': 'PID', 'CLAIM_NO': 'CLAIM_NO', 'DATE_': 'DATE_', 'PARAS': 'PARAS', 'VILLAGE': 'VILLAGE', 'HAMLET': 'HAMLET', 'PARTIES': 'PARTIES', 'Kitongoji': 'Kitongoji', 'Matumizi_y': 'Matumizi_y', 'Umiliki': 'Umiliki', 'Topolijia': 'Topolijia', 'Majira_ya_': 'Majira_ya_', 'Shahidi_wa': 'Shahidi_wa', 'Kaskazini': 'Kaskazini', 'Kusini': 'Kusini', 'Magharibi': 'Magharibi', 'Wenza': 'Wenza', 'Watoto': 'Watoto', 'Wengineo': 'Wengineo', 'Mashariki': 'Mashariki', 'Haki_ya_Nj': 'Haki_ya_Nj', 'Kijiji': 'Kijiji', 'Shahidi__1': 'Shahidi__1', 'Toa_maoni_': 'Toa_maoni_', 'ALLOWED': 'ALLOWED', 'layer': 'layer', 'path': 'path', });
lyr_Migogoro_2.set('fieldAliases', {'PID': 'PID', 'CLAIM_NO': 'CLAIM_NO', 'DATE_': 'DATE_', 'PARAS': 'PARAS', 'VILLAGE': 'VILLAGE', 'HAMLET': 'HAMLET', 'PARTIES': 'PARTIES', 'Kitongoji': 'Kitongoji', 'Matumizi_y': 'Matumizi_y', 'Umiliki': 'Umiliki', 'Topolijia': 'Topolijia', 'Majira_ya_': 'Majira_ya_', 'Shahidi_wa': 'Shahidi_wa', 'Kaskazini': 'Kaskazini', 'Kusini': 'Kusini', 'Magharibi': 'Magharibi', 'Wenza': 'Wenza', 'Watoto': 'Watoto', 'Wengineo': 'Wengineo', 'Mashariki': 'Mashariki', 'Haki_ya_Nj': 'Haki_ya_Nj', 'Kijiji': 'Kijiji', 'Shahidi__1': 'Shahidi__1', 'Toa_maoni_': 'Toa_maoni_', 'ALLOWED': 'ALLOWED', 'layer': 'layer', 'path': 'path', });
lyr_Mpango_wa_matumizi_ya_Ardhi_3.set('fieldAliases', {'Id': 'Id', 'TUMIZI': 'TUMIZI', 'UKUBWA__HA': 'UKUBWA__HA', 'ASILIMIA': 'ASILIMIA', });
lyr_MashambaSafi_1.set('fieldImages', {'PID': 'TextEdit', 'CLAIM_NO': 'TextEdit', 'DATE_': 'TextEdit', 'PARAS': 'TextEdit', 'VILLAGE': 'TextEdit', 'HAMLET': 'TextEdit', 'PARTIES': 'TextEdit', 'Kitongoji': 'TextEdit', 'Matumizi_y': 'TextEdit', 'Umiliki': 'TextEdit', 'Topolijia': 'TextEdit', 'Majira_ya_': 'TextEdit', 'Shahidi_wa': 'TextEdit', 'Kaskazini': 'TextEdit', 'Kusini': 'TextEdit', 'Magharibi': 'TextEdit', 'Wenza': 'TextEdit', 'Watoto': 'TextEdit', 'Wengineo': 'TextEdit', 'Mashariki': 'TextEdit', 'Haki_ya_Nj': 'TextEdit', 'Kijiji': 'TextEdit', 'Shahidi__1': 'TextEdit', 'Toa_maoni_': 'TextEdit', 'ALLOWED': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Migogoro_2.set('fieldImages', {'PID': 'TextEdit', 'CLAIM_NO': 'TextEdit', 'DATE_': 'TextEdit', 'PARAS': 'TextEdit', 'VILLAGE': 'TextEdit', 'HAMLET': 'TextEdit', 'PARTIES': 'TextEdit', 'Kitongoji': 'TextEdit', 'Matumizi_y': 'TextEdit', 'Umiliki': 'TextEdit', 'Topolijia': 'TextEdit', 'Majira_ya_': 'TextEdit', 'Shahidi_wa': 'TextEdit', 'Kaskazini': 'TextEdit', 'Kusini': 'TextEdit', 'Magharibi': 'TextEdit', 'Wenza': 'TextEdit', 'Watoto': 'TextEdit', 'Wengineo': 'TextEdit', 'Mashariki': 'TextEdit', 'Haki_ya_Nj': 'TextEdit', 'Kijiji': 'TextEdit', 'Shahidi__1': 'TextEdit', 'Toa_maoni_': 'TextEdit', 'ALLOWED': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Mpango_wa_matumizi_ya_Ardhi_3.set('fieldImages', {'Id': 'Range', 'TUMIZI': 'TextEdit', 'UKUBWA__HA': 'TextEdit', 'ASILIMIA': 'TextEdit', });
lyr_MashambaSafi_1.set('fieldLabels', {'PID': 'no label', 'CLAIM_NO': 'inline label - always visible', 'DATE_': 'no label', 'PARAS': 'no label', 'VILLAGE': 'no label', 'HAMLET': 'no label', 'PARTIES': 'inline label - always visible', 'Kitongoji': 'no label', 'Matumizi_y': 'no label', 'Umiliki': 'no label', 'Topolijia': 'no label', 'Majira_ya_': 'no label', 'Shahidi_wa': 'no label', 'Kaskazini': 'no label', 'Kusini': 'no label', 'Magharibi': 'no label', 'Wenza': 'no label', 'Watoto': 'no label', 'Wengineo': 'no label', 'Mashariki': 'no label', 'Haki_ya_Nj': 'no label', 'Kijiji': 'no label', 'Shahidi__1': 'no label', 'Toa_maoni_': 'no label', 'ALLOWED': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Migogoro_2.set('fieldLabels', {'PID': 'no label', 'CLAIM_NO': 'inline label - always visible', 'DATE_': 'no label', 'PARAS': 'no label', 'VILLAGE': 'no label', 'HAMLET': 'no label', 'PARTIES': 'inline label - always visible', 'Kitongoji': 'no label', 'Matumizi_y': 'no label', 'Umiliki': 'no label', 'Topolijia': 'no label', 'Majira_ya_': 'no label', 'Shahidi_wa': 'no label', 'Kaskazini': 'no label', 'Kusini': 'no label', 'Magharibi': 'no label', 'Wenza': 'no label', 'Watoto': 'no label', 'Wengineo': 'no label', 'Mashariki': 'no label', 'Haki_ya_Nj': 'no label', 'Kijiji': 'no label', 'Shahidi__1': 'no label', 'Toa_maoni_': 'no label', 'ALLOWED': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Mpango_wa_matumizi_ya_Ardhi_3.set('fieldLabels', {'Id': 'no label', 'TUMIZI': 'inline label - always visible', 'UKUBWA__HA': 'no label', 'ASILIMIA': 'no label', });
lyr_Mpango_wa_matumizi_ya_Ardhi_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});