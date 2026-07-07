import { SyncOutlined } from "@ant-design/icons";
import { GoogleMap, useLoadScript } from "@react-google-maps/api";
import { Button, Input, Row, Space, Col } from "antd";
import { useEffect, useState } from "react";
import {
  LoadCanvasTemplateNoReload,
  loadCaptchaEnginge,
  validateCaptcha,
} from "react-simple-captcha";
function GoogleComponent() {
  // Downloads and initializes the Google Maps JavaScript SDK.
  // Once loaded, window.google.maps becomes available.

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyBeofey7J0brfB0XClHepQDqh6j1pOgwUk", // API key generated from Google Cloud Platform
  });
  const [ShowGoogleMap, setShowGoogleMap] = useState(false);
  const center = {
    lat: 20.5937,
    lng: 78.9629,
  };
  const [captcha, setCaptcha] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      loadCaptchaEnginge(6);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  if (!isLoaded) {
    console.log(window.google);
    return <h2>Loading...</h2>;
  }
  console.log(window.google);

  // North and South use latitude values
  // East and West use longitude values
  // Latitude range: -90 to +90 (North ↕ South)
  // Longitude range: -180 to +180 (West ↔ East)
  // Defines the geographical boundaries of India
  const INDIA_BOUNDS = {
    north: 37,
    south: 6,
    east: 97,
    west: 68,
  };
  function handleSubmit() {
    if (validateCaptcha(captcha)) {
      setShowGoogleMap(true);
    } else {
      setShowGoogleMap(false);
      loadCaptchaEnginge(6);
      setCaptcha("");
    }
  }

  return (
    <>
      <Row
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Col style={{ display: "flex", alignItems: "flex-start" }}>
          <LoadCanvasTemplateNoReload />
          <SyncOutlined
            onClick={() => {
              loadCaptchaEnginge(6);
              setCaptcha("");
            }}
          />
        </Col>
        <Space.Compact style={{ width: "50%" }}>
          <Input
            placeholder="Enter CAPTCHA to view the Google Map."
            maxLength={6}
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
          />
          <Button type="primary" onClick={handleSubmit}>
            Verify
          </Button>
        </Space.Compact>
      </Row>
      {ShowGoogleMap ? (
        <GoogleMap
          // Renders the Google Map using the loaded Google Maps SDK
          mapContainerStyle={{ width: "50%", height: "500px" }} // Defines the width and height of the map container
          center={center} // Initial center location when the map loads
          zoom={4} // Determines how close the map is zoomed when it first loads and we can use range from (0 to 22)
          options={{
            streetViewControl: false, // Removes the Pegman (Street View) control from the map UI
            mapTypeControl: false, // To remove satelite and map toggle ui
            zoomControl: true, // To show + and - in the UI
            minZoom: 3, // Minimum zoom level allowed (prevents excessive zooming out)
            maxZoom: 20, // Maximum zoom level allowed (prevents excessive zooming in)
            cameraControl: false, // Removes camera/navigation controls (arrow controls) from the UI
            restriction: {
              latLngBounds: INDIA_BOUNDS, // Restricts map panning to the specified geographical bounds
              strictBounds: true, // Prevents users from dragging outside the defined bounds
            },
            zoomControlOptions: {
              position: window.google.maps.ControlPosition.TOP_RIGHT, // Positions the zoom controls at the top-right corner of the map
            },
          }}
        />
      ) : (
        ""
      )}
    </>
  );
}
export default GoogleComponent;
