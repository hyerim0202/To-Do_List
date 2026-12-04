// ===== 요소 가져오기 =====
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');
const addBtn = document.getElementById('addBtn');


// ===== [새로 추가] 할 일 데이터를 담는 객체 배열 =====
// 예: [{ text: 'JavaScript 공부하기', done: false }, ...]
let todos = [];


// ===== [새로 추가] 배열을 localStorage에 저장하는 함수 =====
function saveTodos() {
  // localStorage에는 문자열만 저장되므로 배열 → 문자열로 바꿔서 저장
  localStorage.setItem('todos', JSON.stringify(todos));
}


// ===== 할 일 하나(li)를 만들어 목록에 넣는 함수 =====
// (변경) 글자 대신 할 일 객체(todo)를 받습니다
function createTodoItem(todo) {
  const li = document.createElement('li');

  // (새로 추가) 저장된 데이터가 완료 상태면 처음부터 done 붙이기
  if (todo.done) {
    li.classList.add('done');
  }

  // 할 일 텍스트
  const span = document.createElement('span');
  span.textContent = todo.text;
  span.classList.add('todo-text');

  // ① 텍스트를 클릭하면 완료 상태로 변경
  // ③ 다시 클릭하면 미완료 상태로 돌아옴
  span.addEventListener('click', function () {
    todo.done = !todo.done;      // 데이터 뒤집기 (true ↔ false)
    li.classList.toggle('done'); // 화면 뒤집기
    saveTodos();                 // 바뀐 상태 저장
    updateCount();               // ⑧ 개수 갱신
  });

  // ④ 삭제 버튼 만들기
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '삭제';
  deleteBtn.classList.add('delete-btn');

  // ⑤ 삭제 버튼을 클릭하면 해당 할 일을 목록에서 제거
  deleteBtn.addEventListener('click', function () {
    const index = todos.indexOf(todo); // 배열에서 이 할 일의 위치 찾기
    todos.splice(index, 1);            // 그 위치에서 1개 지우기
    li.remove();                       // 화면에서도 지우기
    saveTodos();                       // 지운 결과 저장
    updateCount();                     // ⑧ 개수 갱신
  });

  // ④ 텍스트 다음(오른쪽)에 삭제 버튼을 넣기
  li.append(span, deleteBtn);
  todoList.append(li);
}


// ===== [추가] 버튼을 눌렀을 때 =====
function addTodo() {
  const text = todoInput.value.trim();

  if (text === '') {
    alert('할 일을 입력하세요.');
    return;
  }

  // (새로 추가) 객체를 만들어 배열에 넣고 저장
  const newTodo = { text: text, done: false };
  todos.push(newTodo);
  saveTodos();

  createTodoItem(newTodo);
  updateCount(); // ⑧ 추가하면 개수 갱신

  todoInput.value = '';
  todoInput.focus();
}

// (변경) onclick 대신 addEventListener로 연결
addBtn.addEventListener('click', addTodo);


// ===== ⑥ 전체 개수 + ⑦ 완료 개수를 세서 표시하는 함수 =====
function updateCount() {
  const items = todoList.querySelectorAll('li'); // ⑥ 전체 할 일
  let doneCount = 0;

  // ⑦ li를 하나씩 확인해서 'done' 클래스가 있으면 1 더하기
  for (let i = 0; i < items.length; i++) {
    if (items[i].classList.contains('done')) {
      doneCount++;
    }
  }

  todoCount.textContent = `전체 ${items.length}개 / 완료 ${doneCount}개`;
}


// ===== [새로 추가] 페이지를 열 때 저장된 데이터 불러오기 =====
const saved = localStorage.getItem('todos');

if (saved !== null) {
  // 저장된 게 있으면 문자열 → 배열로 바꿔서 사용
  todos = JSON.parse(saved);
} else {
  // 처음 접속이면 기본 할 일 2개를 넣고 저장
  const firstTodos = ['JavaScript 공부하기', '과제 제출하기'];

  for (let i = 0; i < firstTodos.length; i++) {
    todos.push({ text: firstTodos[i], done: false });
  }
  saveTodos();
}

// 배열에 있는 할 일을 하나씩 화면에 그리기
for (let i = 0; i < todos.length; i++) {
  createTodoItem(todos[i]);
}
updateCount();
