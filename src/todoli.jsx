import { useState } from "react";
import './styles.css'

const TDL = () => {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [input3, setInput3] = useState("");
  const [texts, setTexts] = useState([]);

  const [editingIndex, setEditingIndex] = useState(null);
  const [editInput1, setEditInput1] = useState("");
  const [editInput2, setEditInput2] = useState("");
  const [editInput3, setEditInput3] = useState("");

  const [showNewInput, setShowNewInput] = useState(false);

  const handleAddText = () => {
    if (input2 === "") {
      alert("لطفا زمان را وارد کنید");
      return;
    }

    if (!input1.trim() && !input3.trim()) {
      alert("لطفا حداقل یکی از ورودی‌ها را وارد کنید");
      return;
    }

    const newItem = {
      input1: input1.trim(),
      input2,
      input3: input3.trim(),
    };

    setTexts((prev) => [...prev, newItem]);

    setInput1("");
    setInput2("");
    setInput3("");
  };

  const handleDelete = (indexToDelete) => {
    setTexts((prev) => prev.filter((_, i) => i !== indexToDelete));
  };

  const handleShowNewInput = () => {
    setShowNewInput(true);
    setEditingIndex(null);
    setEditInput1("");
    setEditInput2("");
    setEditInput3("");
  };

  const handleConfirmAdd = () => {
    if (editInput2 === "") {
      alert("لطفا زمان را وارد کنید");
      return;
    }

    if (!editInput1.trim() && !editInput3.trim()) {
      alert("لطفا حداقل یکی از ورودی‌ها را وارد کنید");
      return;
    }

    const exists = texts.some(
      (item) =>
        item.input1 === editInput1.trim() &&
        item.input2 === editInput2 &&
        item.input3 === editInput3.trim()
    );

    if (exists) {
      alert("این مقدار قبلاً وجود دارد.");
      return;
    }

    const newItem = {
      input1: editInput1.trim(),
      input2: editInput2,
      input3: editInput3.trim(),
    };
    setTexts((prev) => [...prev, newItem]);
    setShowNewInput(false);
    setEditInput1("");
    setEditInput2("");
    setEditInput3("");
  };

  const handleEdit = (index) => {
    const item = texts[index];
    setEditingIndex(index);
    setEditInput1(item.input1);
    setEditInput2(item.input2);
    setEditInput3(item.input3);
    setShowNewInput(true);
  };

  const handleSaveEdit = () => {
    if (editInput2 === "") {
      alert("لطفا زمان را وارد کنید");
      return;
    }

    if (!editInput1.trim() && !editInput3.trim()) {
      alert("لطفا حداقل یکی از ورودی‌ها را وارد کنید");
      return;
    }

    const updatedItem = {
      input1: editInput1.trim(),
      input2: editInput2,
      input3: editInput3.trim(),
    };

    const exists = texts.some(
      (item, idx) =>
        idx !== editingIndex &&
        item.input1 === updatedItem.input1 &&
        item.input2 === updatedItem.input2 &&
        item.input3 === updatedItem.input3
    );

    if (exists) {
      alert("این مقدار قبلاً وجود دارد.");
      return;
    }

    setTexts((prev) =>
      prev.map((item, idx) => (idx === editingIndex ? updatedItem : item))
    );

    setEditingIndex(null);
    setShowNewInput(false);
    setEditInput1("");
    setEditInput2("");
    setEditInput3("");
  };

  return (
    <div>
      <hr></hr>
    <div id="d">
      <h3>افزودن مقدار جدید</h3>
      <br></br>
      <input
        type="text"
        placeholder="Input 1"
        value={input1}
        onChange={(e) => setInput1(e.target.value)}
        id="inp"
      />
      <br></br>
      <input
        type="time"
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
        id="inp1"
      />
      <br></br>
      <input
        type="text"
        placeholder="Input 3"
        value={input3}
        onChange={(e) => setInput3(e.target.value)}
        id="inp2"
      />
      <br></br>
      <button onClick={handleAddText} id="b">
        نمایش متن
      </button>


      <button onClick={handleShowNewInput}>اضافه یا ویرایش مقدار</button>

      {showNewInput && (
        <div>
          <input
            type="text"
            placeholder="Input 1"
            value={editInput1}
            onChange={(e) => setEditInput1(e.target.value)}
            id="inp3"
          />
          <input
            type="time"
            value={editInput2}
            onChange={(e) => setEditInput2(e.target.value)}
            id="inp5"
          />
          <input
            type="text"
            placeholder="Input 3"
            value={editInput3}
            onChange={(e) => setEditInput3(e.target.value)}
            id="inp4"
          />

          {editingIndex === null ? (
            <button onClick={handleConfirmAdd}>تایید اضافه کردن</button>
          ) : (
            <button onClick={handleSaveEdit}>ذخیره تغییرات</button>
          )}
        </div>
      )}

      {texts.length === 0 && <p>there isn't any work</p>}

      <ul id="li">
        {texts.map((text, index) => (
          <li key={index}>
            {text.input1} {text.input2} {text.input3}
            <button onClick={() => handleEdit(index)}>ویرایش</button>
            <button onClick={() => handleDelete(index)}>حذف</button>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
};

export default TDL;
