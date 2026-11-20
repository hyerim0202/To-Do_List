// ===== 요소 가져오기 =====
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');


// ===== 할 일 하나(li)를 만들어 목록에 넣는 함수 =====
function createTodoItem(text) {
  const li = document.createElement('li');

  // 할 일 텍스트
  const span = document.createElement('span');
  span.textContent = text;
  span.classList.add('todo-text');

  // ① 텍스트를 클릭하면 완료 상태로 변경
  // ③ 다시 클릭하면 미완료 상태로 돌아옴 (toggle: 없으면 붙이고, 있으면 뗌)
  span.addEventListener('click', function () {
    li.classList.toggle('done');
    updateCount(); // ⑧ 완료 상태를 바꾸면 개수 갱신
  });

  // ④ 삭제 버튼 만들기
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '삭제';
  deleteBtn.classList.add('delete-btn');

  // ⑤ 삭제 버튼을 클릭하면 해당 할 일을 목록에서 제거
  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateCount(); // ⑧ 삭제하면 개수 갱신
  });

  // ④ 텍스트 다음(오른쪽)에 삭제 버튼을 넣기
  li.append(span, deleteBtn);
  todoList.append(li);
}


// ===== [추가] 버튼을 눌렀을 때 (기존 기능) =====
function addTodo() {
  const text = todoInput.value.trim();

  if (text === '') {
    alert('할 일을 입력하세요.');
    return;
  }

  createTodoItem(text);
  updateCount(); // ⑧ 추가하면 개수 갱신

  todoInput.value = '';
  todoInput.focus();
}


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


// ===== 처음 화면에 보여줄 할 일 =====
const firstTodos = ['JavaScript 공부하기', '과제 제출하기'];

for (let i = 0; i < firstTodos.length; i++) {
  createTodoItem(firstTodos[i]);
}
updateCount();