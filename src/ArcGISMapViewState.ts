import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  ArcGISMapViewState,
  type ArcGISMapViewStateInterface,
  type ArcGISMapViewStateParams,
  type ArcGISViewState,
  type ArcGISViewStateOptions,
} from '@mapconductor/js-for-arcgis/state';

// The view state itself lives in @mapconductor/js-for-arcgis, shared with
// vue-for-arcgis. Only the React hook stays here.
export { ArcGISMapViewState };
export type {
  ArcGISMapViewStateInterface,
  ArcGISMapViewStateParams,
  ArcGISViewState,
  ArcGISViewStateOptions,
};

export function useArcGISViewState(params: ArcGISMapViewStateParams = {}): ArcGISMapViewStateInterface {
  const [state] = useState(() => new ArcGISMapViewState(params));
  useObservedMapViewState(state);
  return state;
}
