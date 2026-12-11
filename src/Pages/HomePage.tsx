import React from "react";
import { PixelTown } from "@/components/world/PixelTown";

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center">
      <PixelTown />
    </div>
  );
};
