var wms_layers = [];

var format_M3_1_VisualizacionProyectos_obra_0 = new ol.format.GeoJSON();
var features_M3_1_VisualizacionProyectos_obra_0 = format_M3_1_VisualizacionProyectos_obra_0.readFeatures(json_M3_1_VisualizacionProyectos_obra_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_M3_1_VisualizacionProyectos_obra_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_M3_1_VisualizacionProyectos_obra_0.addFeatures(features_M3_1_VisualizacionProyectos_obra_0);
var lyr_M3_1_VisualizacionProyectos_obra_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_M3_1_VisualizacionProyectos_obra_0, 
                style: style_M3_1_VisualizacionProyectos_obra_0,
                popuplayertitle: 'M3_1_Visualizacion — Proyectos_obra',
                interactive: true,
                title: '<img src="styles/legend/M3_1_VisualizacionProyectos_obra_0.png" /> M3_1_Visualizacion — Proyectos_obra'
            });

lyr_M3_1_VisualizacionProyectos_obra_0.setVisible(true);
var layersList = [lyr_M3_1_VisualizacionProyectos_obra_0];
lyr_M3_1_VisualizacionProyectos_obra_0.set('fieldAliases', {'fid': 'fid', 'proyecto': 'proyecto', 'region': 'region', 'tipo': 'tipo', 'presupuesto_mxn': 'presupuesto_mxn', 'avance_prog_jun': 'avance_prog_jun', 'avance_real_jun': 'avance_real_jun', 'avance_prog_sep': 'avance_prog_sep', 'avance_real_sep': 'avance_real_sep', 'kpi_global': 'kpi_global', 'kpi_global_prog': 'kpi_global_prog', 'promedio': 'promedio', 'kpi_por_region': 'kpi_por_region', });
lyr_M3_1_VisualizacionProyectos_obra_0.set('fieldImages', {'fid': 'Hidden', 'proyecto': 'TextEdit', 'region': 'TextEdit', 'tipo': 'TextEdit', 'presupuesto_mxn': 'Range', 'avance_prog_jun': 'TextEdit', 'avance_real_jun': 'TextEdit', 'avance_prog_sep': 'TextEdit', 'avance_real_sep': 'TextEdit', 'kpi_global': 'TextEdit', 'kpi_global_prog': 'TextEdit', 'promedio': 'TextEdit', 'kpi_por_region': 'TextEdit', });
lyr_M3_1_VisualizacionProyectos_obra_0.set('fieldLabels', {'proyecto': 'no label', 'region': 'no label', 'tipo': 'no label', 'presupuesto_mxn': 'no label', 'avance_prog_jun': 'no label', 'avance_real_jun': 'no label', 'avance_prog_sep': 'no label', 'avance_real_sep': 'no label', 'kpi_global': 'no label', 'kpi_global_prog': 'no label', 'promedio': 'no label', 'kpi_por_region': 'no label', });
lyr_M3_1_VisualizacionProyectos_obra_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});