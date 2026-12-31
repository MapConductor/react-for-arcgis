export { ArcGISActualCircle, ArcGISActualGroundImage, ArcGISActualMap, ArcGISActualMarker, ArcGISActualPolygon, ArcGISActualPolyline, ArcGISActualRasterLayer, ArcGISConfig, ArcGISDesign, ArcGISDesignType, ArcGISDesignTypeChangeHandler, ArcGISDesignTypeInterface, ArcGISMapProvider, ArcGISMapViewController, ArcGISMapViewInitOptions, ZoomAltitudeConverter, ZoomAltitudeViewportSize, arcGISScaleToZoom, arcGISZoomToScale } from '@mapconductor/js-for-arcgis';
import * as React from 'react';
import React__default from 'react';
import { MapViewBaseProps, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, GeoRectBounds } from '@mapconductor/js-sdk-core';
import { ArcGISMapViewStateInterface } from '@mapconductor/js-for-arcgis/state';
export { ArcGISMapViewState, ArcGISMapViewStateInterface, ArcGISMapViewStateParams, ArcGISViewState, ArcGISViewStateOptions } from '@mapconductor/js-for-arcgis/state';
export { useArcGISViewState } from './state.js';

interface ArcGISMapViewProps extends MapViewBaseProps<ArcGISMapViewStateInterface> {
    style?: React__default.CSSProperties;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    minZoom?: number;
    maxZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    onError?: (error: Error) => void;
    children?: React__default.ReactNode;
}

declare function ArcGISMapView({ state, mapStyle, onStyleDiagnostics, className, style, markerTilingOptions, polylineTilingOptions, circleTilingOptions, minZoom, maxZoom, restrictBounds, cameraRestriction, onError, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, children, useSceneView, }: ArcGISMapViewProps & {
    useSceneView?: boolean;
}): React.JSX.Element;
declare function ArcGISMapView2D(props: ArcGISMapViewProps): React.JSX.Element;

export { ArcGISMapView, ArcGISMapView2D };
export type { ArcGISMapViewProps };
