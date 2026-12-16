import { Canvas, RouteStoryboard } from "tempo-sdk/canvas";

export default function SitePagesCanvas() {
  return (
    <Canvas name="Site Pages" backgroundColor="#232323">
      <RouteStoryboard
        id="ExploreView"
        name="Collections — Explore view"
        route="/collections"
        layout={{ x: 0, y: 0, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="GridView"
        name="Collections — Grid view"
        route="/collections?view=grid"
        layout={{ x: 1490, y: 0, width: 1440, height: 900 }}
      />
      <RouteStoryboard
        id="ProductPage"
        name="Product — Sela Sofa"
        route="/products/sela-sofa"
        layout={{ x: 0, y: 1076, width: 1440, height: 900 }}
      />
    </Canvas>
  );
}
