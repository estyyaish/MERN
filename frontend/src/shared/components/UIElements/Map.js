import { useEffect, useRef } from "react";
import OLMap from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import "./Map.css";

export default function Map({ center, zoom, className, style }) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = new OLMap({
      target: mapRef.current,                   
      layers: [new TileLayer({ source: new OSM() })],
      view: new View({
        center: fromLonLat([center.lng, center.lat]),
        zoom,
      }),
    });

    return () => map.setTarget(undefined);       
  }, [center, zoom]);

  return <div ref={mapRef} className={`map ${className || ""}`} style={style} />;
}