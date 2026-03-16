<template>
  <div class="main-container">
    <Header />

    <div class="container mt-4 content-area">
      <div class="row">
        <div class="col-md-3">
          <Sidebar />
        </div>

        <div class="col-md-9">
          <router-view />
        </div>
      </div>
    </div>

    <footer class="footer">
      Copyrights © reserved to open source students
    </footer>
  </div>
</template>

<script>
import Header from "./components/Header.vue";
import Sidebar from "./components/Sidebar.vue";

export default {
  components: {
    Header,
    Sidebar,
  },
};
</script>

<style>
/* GLOBAL */

body {
  background: linear-gradient(135deg, #2c1810, #1a0d06);
  min-height: 100vh;
  font-family: "Segoe UI", sans-serif;
  color: #fef0e8;
}

/* LAYOUT — footer pinned to bottom */

.main-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-area {
  flex: 1;
}

/* HEADER */

.header {
  background: linear-gradient(90deg, #c1440e, #e8722a);
  padding: 25px;
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  border-radius: 12px;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  margin-bottom: 25px;
}

/* SIDEBAR */

.sidebar {
  background: rgba(255, 200, 160, 0.07);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 180, 120, 0.12);
  overflow: hidden;
}

.sidebar li {
  background: transparent;
  color: #f5c4a1;
  padding: 14px;
  border: none;
  transition: 0.3s;
  cursor: pointer;
}

.sidebar li.active {
  background: #c1440e;
  border-color: #c1440e;
  color: white;
}

.sidebar li:hover {
  background: #e8722a;
  color: white;
  transform: translateX(5px);
}

/* TABLE CARD */

.students-table {
  background: rgba(255, 200, 160, 0.07);
  backdrop-filter: blur(10px);
  border-radius: 14px;
  padding: 25px;
  border: 1px solid rgba(255, 180, 120, 0.12);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

/* TABLE */

table {
  color: #fde8d8;
}

table th {
  background: #4a1e0a;
  color: #fde8d8;
  border: none;
}

table td {
  border-color: #4a1e0a;
}

/* ADD BUTTON */

.add-btn {
  background: linear-gradient(90deg, #c1440e, #e8722a);
  border: none;
  padding: 10px 22px;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  transition: 0.3s;
}

.add-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(232, 114, 42, 0.6);
}

/* MODAL */

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-box {
  background: #2c1810;
  padding: 25px;
  border-radius: 12px;
  width: 320px;
  border: 1px solid #4a1e0a;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
}

.modal-box input {
  background: #1a0d06;
  border: 1px solid #4a1e0a;
  color: #fde8d8;
}

.modal-box input::placeholder {
  color: #b07050;
}

/* VIEWS */

.view-page {
  background: rgba(255, 200, 160, 0.07);
  backdrop-filter: blur(10px);
  border-radius: 14px;
  padding: 25px;
  border: 1px solid rgba(255, 180, 120, 0.12);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.view-page h2 {
  color: #e8722a;
  margin-bottom: 15px;
}

/* FOOTER */

.footer {
  margin-top: auto;
  background: linear-gradient(90deg, #c1440e, #e8722a);
  text-align: center;
  padding: 18px;
  border-radius: 10px 10px 0 0;
  font-weight: 500;
  color: white;
}
</style>
