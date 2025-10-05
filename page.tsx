import React from "react";
import Header from "../components/Header";
import ProfileCard from "../components/ProfileCard";
import SkillList from "../components/SkillList";
import Footer from "../components/Footer";
import Layout from "../components/Layout";

export default function Page() {
  return (
    <Layout>
      <Header />
      <ProfileCard />
      <SkillList />
      <Footer />
    </Layout>
  );
}
