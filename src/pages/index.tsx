"use client";

import React from "react";
import type { GetServerSideProps } from "next";

type Props = {
  user: { id: string; email: string; name: string };
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  try {
    const cookie = ctx.req.headers.cookie || "";
    const origin = process.env.CONTAINER_ORIGIN;
    if (!origin) {
      return {
        redirect: {
          destination: "/",
          permanent: false,
        },
      };
    }

    const res = await fetch(`${origin}/api/auth/verify`, {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
    });

    if (res.status !== 200) {
      return {
        redirect: {
          destination: `${origin}/`,
          permanent: false,
        },
      };
    }

    const data = (await res.json()) as { user: Props["user"]; message: string };
    return { props: { user: data.user } };
  } catch (e) {
    return {
      redirect: {
        destination: process.env.CONTAINER_ORIGIN ? `${process.env.CONTAINER_ORIGIN}/` : "/",
        permanent: false,
      },
    };
  }
};

export default function RemotePage({ user }: Props) {
  return <h1>My Remote App 2 - Welcome {user.name}</h1>;
}
