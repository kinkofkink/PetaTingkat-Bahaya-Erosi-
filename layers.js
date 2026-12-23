var wms_layers = [];

var format_tingkatbahayaerosivektor_0 = new ol.format.GeoJSON();
var features_tingkatbahayaerosivektor_0 = format_tingkatbahayaerosivektor_0.readFeatures(json_tingkatbahayaerosivektor_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tingkatbahayaerosivektor_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tingkatbahayaerosivektor_0.addFeatures(features_tingkatbahayaerosivektor_0);
var lyr_tingkatbahayaerosivektor_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tingkatbahayaerosivektor_0, 
                style: style_tingkatbahayaerosivektor_0,
                popuplayertitle: 'tingkat bahaya erosi vektor',
                interactive: true,
    title: 'tingkat bahaya erosi vektor<br />\
    <img src="styles/legend/tingkatbahayaerosivektor_0_0.png" /> Sangat Ringan  (< 15 ton/ha/thn)<br />\
    <img src="styles/legend/tingkatbahayaerosivektor_0_1.png" /> Ringan (15 – 60 ton/ha/thn)<br />\
    <img src="styles/legend/tingkatbahayaerosivektor_0_2.png" /> Sedang (60 – 180 ton/ha/thn)<br />\
    <img src="styles/legend/tingkatbahayaerosivektor_0_3.png" /> 
Berat (180 – 480 ton/ha/thn)
<br />\
    <img src="styles/legend/tingkatbahayaerosivektor_0_4.png" /> 
Sangat Berat (> 480 ton/ha/thn)
<br />' });

lyr_tingkatbahayaerosivektor_0.setVisible(true);
var layersList = [lyr_tingkatbahayaerosivektor_0];
lyr_tingkatbahayaerosivektor_0.set('fieldAliases', {'DN': 'DN', });
lyr_tingkatbahayaerosivektor_0.set('fieldImages', {'DN': 'Range', });
lyr_tingkatbahayaerosivektor_0.set('fieldLabels', {'DN': 'no label', });
lyr_tingkatbahayaerosivektor_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'multiply';
});