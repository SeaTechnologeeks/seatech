'use client';
import { useEffect, useState } from "react";
import Loader from "../Pages/Loader"
import Homepage from "../Pages/Page"

export default function Home() {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a delay to showcase the loader
    const delay = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    // Clean up function to clear the timeout
    return () => clearTimeout(delay);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader /> // Show loader if isLoading is true
      ) : (
        <Homepage/> // Show LandingPage once loading is complete
      )}
    </>
  );
};