import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Button, Input, List, Checkbox, Toast, SwipeAction } from 'antd-mobile';
import 'antd-mobile/es/global/global.css';

function App() {
  // 状态管理：待办列表、输入框内容
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  // 1. 加载所有 Todo
  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      Toast.show({ content: '加载失败：' + error.message, type: 'fail' });
    } else {
      setTodos(data);
    }
  };
  
  // 2. 添加新 Todo
  const addTodo = async () => {
    if (!inputValue.trim()) {
      Toast.show({ content: '内容不能为空', type: 'warning' });
      return;
    }
    
    const { data, error } = await supabase
      .from('todos')
      .insert([{ content: inputValue }])
      .select();
    
    if (error) {
      Toast.show({ content: '添加失败：' + error.message, type: 'fail' });
    } else {
      setTodos([...data, ...todos]); // 新增的放在最前面
      setInputValue(''); // 清空输入框
      Toast.show({ content: '添加成功', type: 'success' });
    }
  };
  
  // 3. 切换 Todo 完成状态
  const toggleTodo = async (id, isCompleted) => {
    const { error } = await supabase
      .from('todos')
      .update({ is_completed: !isCompleted })
      .eq('id', id);
    
    if (error) {
      Toast.show({ content: '修改失败：' + error.message, type: 'fail' });
    } else {
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, is_completed: !isCompleted } : todo
      ));
    }
  };
  
  // 4. 删除 Todo
  const deleteTodo = async (id) => {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);
    
    if (error) {
      Toast.show({ content: '删除失败：' + error.message, type: 'fail' });
    } else {
      setTodos(todos.filter(todo => todo.id !== id));
      Toast.show({ content: '删除成功', type: 'success' });
    }
  };
  
  // 页面加载时获取 Todo 列表
  useEffect(() => {
    fetchTodos();
  }, []);
  
  return (
    <div style={{ padding: '16px', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>我的 Todo List</h2>
      
      {/* 新增 Todo 输入框 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <Input
          placeholder="输入待办事项..."
          value={inputValue}
          onChange={v => setInputValue(v)}
          onPressEnter={addTodo}
          style={{ flex: 1 }}
        />
        <Button onClick={addTodo} color="primary">添加</Button>
      </div>
      
      {/* Todo 列表 */}
      {todos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px', color: '#999' }}>
          暂无待办事项，添加一个吧！
        </div>
      ) : (
        <List>
          {todos.map(todo => (
            <SwipeAction
              key={todo.id}
              rightActions={[
                {
                  text: '删除',
                  color: 'white',
                  backgroundColor: 'red',
                  onClick: () => deleteTodo(todo.id),
                },
              ]}
            >
              <List.Item
                prefix={
                  <Checkbox
                    checked={todo.is_completed}
                    onChange={() => toggleTodo(todo.id, todo.is_completed)}
                  />
                }
                style={{
                  textDecoration: todo.is_completed ? 'line-through' : 'none',
                  color: todo.is_completed ? '#999' : '#333',
                }}
              >
                {todo.content}
              </List.Item>
            </SwipeAction>
          ))}
        </List>
      )}
    </div>
  );
}

export default App;