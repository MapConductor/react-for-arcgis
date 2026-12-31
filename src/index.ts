// The map logic (provider, controller, overlay renderers, designs, view state,
// zoom/scale conversion) is @mapconductor/js-for-arcgis, shared with
// vue-for-arcgis. This package adds the React map view and the
// useArcGISViewState hook.
export {
  ArcGISMapProvider,
  ArcGISMapViewController,
  arcGISScaleToZoom,
  arcGISZoomToScale,
  ArcGISDesign,
  ZoomAltitudeConverter,
} from '@mapconductor/js-for-arcgis';
export type {
  ArcGISDesignTypeChangeHandler,
  ArcGISDesignType,
  ArcGISDesignTypeInterface,
  ArcGISConfig,
  ArcGISMapViewInitOptions,
  ArcGISActualMarker,
  ArcGISActualMap,
  ArcGISActualCircle,
  ArcGISActualPolyline,
  ArcGISActualPolygon,
  ArcGISActualGroundImage,
  ArcGISActualRasterLayer,
  ZoomAltitudeViewportSize,
} from '@mapconductor/js-for-arcgis';
export { ArcGISMapView, ArcGISMapView2D } from './ArcGISMapView.web';
export type { ArcGISMapViewProps } from './ArcGISMapViewProps';
export {
  ArcGISMapViewState,
  useArcGISViewState,
  type ArcGISMapViewStateInterface,
  type ArcGISMapViewStateParams,
  type ArcGISViewState,
  type ArcGISViewStateOptions,
} from './ArcGISMapViewState';
