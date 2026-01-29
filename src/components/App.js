import React from "react";
import './../styles/App.css';
import PageLayout from "./PageLayout";
const App = () => {
  return (
    <PageLayout
        header={<h1>Welcome to my website</h1>}
        footer={<p>This is the content of my website</p>} >
        <p>© 2023 My Website. All rights reserved</p>
    </PageLayout>
  )
}

export default App
