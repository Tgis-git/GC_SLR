var wms_layers = [];


        var lyr_GooglecnSatellite_0 = new ol.layer.Tile({
            'title': 'Google.cn Satellite',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' &middot; <a href="https://www.google.com/intl/zh-CN_cn/permissions/geoguidelines/attr-guide.html">地图数据 ©2016 Google</a>',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_Plots_1_58_UTM_43N_1 = new ol.format.GeoJSON();
var features_Plots_1_58_UTM_43N_1 = format_Plots_1_58_UTM_43N_1.readFeatures(json_Plots_1_58_UTM_43N_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Plots_1_58_UTM_43N_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Plots_1_58_UTM_43N_1.addFeatures(features_Plots_1_58_UTM_43N_1);
var lyr_Plots_1_58_UTM_43N_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Plots_1_58_UTM_43N_1, 
                style: style_Plots_1_58_UTM_43N_1,
                interactive: true,
                title: '<img src="styles/legend/Plots_1_58_UTM_43N_1.png" /> Plots_1_58_UTM_43N'
            });
var format_Sea_level_Rise_2120_Intersections_2 = new ol.format.GeoJSON();
var features_Sea_level_Rise_2120_Intersections_2 = format_Sea_level_Rise_2120_Intersections_2.readFeatures(json_Sea_level_Rise_2120_Intersections_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sea_level_Rise_2120_Intersections_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sea_level_Rise_2120_Intersections_2.addFeatures(features_Sea_level_Rise_2120_Intersections_2);
var lyr_Sea_level_Rise_2120_Intersections_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Sea_level_Rise_2120_Intersections_2, 
                style: style_Sea_level_Rise_2120_Intersections_2,
                interactive: true,
                title: '<img src="styles/legend/Sea_level_Rise_2120_Intersections_2.png" /> Sea_level_Rise_2120_Intersections'
            });
var format_Sea_level_Rise_2050_60_Intersections_3 = new ol.format.GeoJSON();
var features_Sea_level_Rise_2050_60_Intersections_3 = format_Sea_level_Rise_2050_60_Intersections_3.readFeatures(json_Sea_level_Rise_2050_60_Intersections_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sea_level_Rise_2050_60_Intersections_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sea_level_Rise_2050_60_Intersections_3.addFeatures(features_Sea_level_Rise_2050_60_Intersections_3);
var lyr_Sea_level_Rise_2050_60_Intersections_3 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Sea_level_Rise_2050_60_Intersections_3, 
                style: style_Sea_level_Rise_2050_60_Intersections_3,
                interactive: true,
                title: '<img src="styles/legend/Sea_level_Rise_2050_60_Intersections_3.png" /> Sea_level_Rise_2050_60_Intersections'
            });
var format_Sea_level_Rise_202530_Intersections_4 = new ol.format.GeoJSON();
var features_Sea_level_Rise_202530_Intersections_4 = format_Sea_level_Rise_202530_Intersections_4.readFeatures(json_Sea_level_Rise_202530_Intersections_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sea_level_Rise_202530_Intersections_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sea_level_Rise_202530_Intersections_4.addFeatures(features_Sea_level_Rise_202530_Intersections_4);
var lyr_Sea_level_Rise_202530_Intersections_4 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Sea_level_Rise_202530_Intersections_4, 
                style: style_Sea_level_Rise_202530_Intersections_4,
                interactive: true,
                title: '<img src="styles/legend/Sea_level_Rise_202530_Intersections_4.png" /> Sea_level_Rise_2025-30_Intersections'
            });

lyr_GooglecnSatellite_0.setVisible(true);lyr_Plots_1_58_UTM_43N_1.setVisible(true);lyr_Sea_level_Rise_2120_Intersections_2.setVisible(true);lyr_Sea_level_Rise_2050_60_Intersections_3.setVisible(true);lyr_Sea_level_Rise_202530_Intersections_4.setVisible(true);
var layersList = [lyr_GooglecnSatellite_0,lyr_Plots_1_58_UTM_43N_1,lyr_Sea_level_Rise_2120_Intersections_2,lyr_Sea_level_Rise_2050_60_Intersections_3,lyr_Sea_level_Rise_202530_Intersections_4];
lyr_Plots_1_58_UTM_43N_1.set('fieldAliases', {'Name': 'Name', 'ID': 'ID', 'MainID': 'MainID', 'Salinizati': 'Salinizati', 'ID_': 'ID_', 'Social-Acc': 'Social-Acc', 'Forested?': 'Forested?', 'CRZ-Zone': 'CRZ-Zone', 'Salvadora?': 'Salvadora?', 'MeanSTs': 'MeanSTs', 'TidalCycle': 'TidalCycle', 'Notes_1': 'Notes_1', 'Com_Depend': 'Com_Depend', 'Soil Code': 'Soil Code', 'Soil_Macro': 'Soil_Macro', 'SLR_0.4m': 'SLR_0.4m', 'Port_Limit': 'Port_Limit', 'Shoreline-': 'Shoreline-', 'area_hecta': 'area_hecta', 'Plot-Attri': 'Plot-Attri', 'Plot-Att_1': 'Plot-Att_1', 'Area_hec_1': 'Area_hec_1', });
lyr_Sea_level_Rise_2120_Intersections_2.set('fieldAliases', {'Name': 'Name', 'ID': 'ID', 'MainID': 'MainID', 'area_in_he': 'area_in_he', });
lyr_Sea_level_Rise_2050_60_Intersections_3.set('fieldAliases', {'Name': 'Name', 'ID': 'ID', 'MainID': 'MainID', 'area_in_he': 'area_in_he', });
lyr_Sea_level_Rise_202530_Intersections_4.set('fieldAliases', {'Name': 'Name', 'ID': 'ID', 'MainID': 'MainID', 'area_in_he': 'area_in_he', });
lyr_Plots_1_58_UTM_43N_1.set('fieldImages', {'Name': 'TextEdit', 'ID': 'TextEdit', 'MainID': 'TextEdit', 'Salinizati': 'TextEdit', 'ID_': 'TextEdit', 'Social-Acc': 'TextEdit', 'Forested?': 'TextEdit', 'CRZ-Zone': 'TextEdit', 'Salvadora?': 'TextEdit', 'MeanSTs': 'TextEdit', 'TidalCycle': 'TextEdit', 'Notes_1': 'TextEdit', 'Com_Depend': 'TextEdit', 'Soil Code': 'TextEdit', 'Soil_Macro': 'TextEdit', 'SLR_0.4m': 'TextEdit', 'Port_Limit': 'TextEdit', 'Shoreline-': 'TextEdit', 'area_hecta': 'TextEdit', 'Plot-Attri': 'TextEdit', 'Plot-Att_1': 'TextEdit', 'Area_hec_1': 'TextEdit', });
lyr_Sea_level_Rise_2120_Intersections_2.set('fieldImages', {'Name': 'TextEdit', 'ID': 'TextEdit', 'MainID': 'TextEdit', 'area_in_he': 'TextEdit', });
lyr_Sea_level_Rise_2050_60_Intersections_3.set('fieldImages', {'Name': 'TextEdit', 'ID': 'TextEdit', 'MainID': 'TextEdit', 'area_in_he': 'TextEdit', });
lyr_Sea_level_Rise_202530_Intersections_4.set('fieldImages', {'Name': 'TextEdit', 'ID': 'TextEdit', 'MainID': 'TextEdit', 'area_in_he': 'TextEdit', });
lyr_Plots_1_58_UTM_43N_1.set('fieldLabels', {'Name': 'no label', 'ID': 'no label', 'MainID': 'no label', 'Salinizati': 'no label', 'ID_': 'no label', 'Social-Acc': 'no label', 'Forested?': 'no label', 'CRZ-Zone': 'no label', 'Salvadora?': 'no label', 'MeanSTs': 'no label', 'TidalCycle': 'no label', 'Notes_1': 'no label', 'Com_Depend': 'no label', 'Soil Code': 'no label', 'Soil_Macro': 'no label', 'SLR_0.4m': 'no label', 'Port_Limit': 'no label', 'Shoreline-': 'no label', 'area_hecta': 'no label', 'Plot-Attri': 'no label', 'Plot-Att_1': 'no label', 'Area_hec_1': 'no label', });
lyr_Sea_level_Rise_2120_Intersections_2.set('fieldLabels', {'Name': 'no label', 'ID': 'no label', 'MainID': 'no label', 'area_in_he': 'no label', });
lyr_Sea_level_Rise_2050_60_Intersections_3.set('fieldLabels', {'Name': 'no label', 'ID': 'no label', 'MainID': 'no label', 'area_in_he': 'no label', });
lyr_Sea_level_Rise_202530_Intersections_4.set('fieldLabels', {'Name': 'no label', 'ID': 'no label', 'MainID': 'no label', 'area_in_he': 'no label', });
lyr_Sea_level_Rise_202530_Intersections_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});