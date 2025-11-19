// عناصر الصفحة
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// لما نضغط على زر "إضافة"
addBtn.addEventListener("click", addTask);

// كمان لو المستخدم ضغط Enter
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  // لو المدخل فاضي ما نضيفش حاجة
  if (taskText === "") return;

  // إنشاء العنصر الجديد
  const li = document.createElement("li");
  li.textContent = taskText;

  // إنشاء زر الحذف
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "حذف";
  deleteBtn.classList.add("delete-btn");

  // لما نضغط على المهمة → تتعلم كمُنجزة
  li.addEventListener("click", function() {
    li.classList.toggle("done");
  });

  // لما نضغط على زر الحذف → تنحذف المهمة
  deleteBtn.addEventListener("click", function(e) {
    e.stopPropagation(); // علشان ما يتفعلش كود التعليم بالخط
    li.remove();
  });

  // نضيف الزر للمهمة
  li.appendChild(deleteBtn);

  // نضيف المهمة للقائمة
  taskList.appendChild(li);

  // نفضي مربع الكتابة
  taskInput.value = "";
}