"use client";
import React, { useEffect } from 'react'
import Head from "next/head";
import "bootstrap/dist/css/bootstrap.min.css";

function Toplinks() {

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <Head>
        <title>Document</title>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
    </>
  );
}

export default Toplinks;