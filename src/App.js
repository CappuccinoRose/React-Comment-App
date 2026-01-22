import "./App.css";
import ClassNames from "classnames";
import { useState, useEffect } from "react";
import _ from "lodash";

const choice = [
  { type: "hot", text: "最热" },
  { type: "latest", text: "最新" },
];

const list = [
  {
    cid: 1,
    user: {
      id: 1,
      name: "林一",
      avatar: "https://s1.aigei.com/src/img/jpg/c7/c7c4495e16b44e6c92fb4289a40670c2.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:Pu86a2n7jsyeIMsAJfhYshq76M0="
    },
    content: "春风十里，不如你的一句话。时光荏苒，却依然能从字里行间感受到那份温暖的悸动。",
    ctime: "2023-04-15 14:32:18",
    like: 156,
    dislike: 2
  },
  {
    cid: 2,
    user: {
      id: 2,
      name: "刘二",
      avatar: "https://s1.aigei.com/src/img/png/e4/e49cd43dec2f420ea91e9cf4f15504ab.png?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:TznC-jqz8RInC_5hDiQ0HV_y5x0="
    },
    content: "人生如茶，苦尽甘来。每一个平凡的日子里，都藏着不平凡的诗意，只等有心人去发现。",
    ctime: "2023-05-22 09:15:42",
    like: 89,
    dislike: 1
  },
  {
    cid: 3,
    user: {
      id: 3,
      name: "张三",
      avatar: "https://s1.aigei.com/src/img/jpg/e9/e9fd6a7e5e1345a2944549c310bff774.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:qhbL036eisxLLVr3RYPBOsALsdM="
    },
    content: "月光如水，洒在心田。那些曾经以为过不去的坎，如今想来都是生命赋予的珍贵礼物。",
    ctime: "2023-06-08 23:45:33",
    like: 234,
    dislike: 0
  },
  {
    cid: 4,
    user: {
      id: 4,
      name: "李四",
      avatar: "https://s1.aigei.com/src/img/jpg/93/93751e40676b4333a7a672c79a5d1000.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:-H4TLiB3t7Q8OGYfJZqhkrAGLo8="
    },
    content: "岁月静好，现世安稳。一杯清茶，一卷好书，便是人间最美的时光。",
    ctime: "2023-07-03 16:28:55",
    like: 67,
    dislike: 3
  },
  {
    cid: 5,
    user: {
      id: 5,
      name: "王五",
      avatar: "https://s1.aigei.com/src/img/png/61/61442cd621cc41fb875d7e5574dc9fe4.png?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:3m9wqMoePmasfl5apQiqjiqESYU="
    },
    content: "花开花落，云卷云舒。生活中的点点滴滴，都是大自然赠予我们的诗篇。",
    ctime: "2023-08-11 11:05:21",
    like: 145,
    dislike: 1
  },
  {
    cid: 6,
    user: {
      id: 6,
      name: "赵六",
      avatar: "https://s1.aigei.com/src/img/png/a3/a3aff4ca426c440e832531b6b08d8ee4.png?e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:iwY8JqNfcTP9EuUQd0r6OqDg4wE="
    },
    content: "山高水长，路远马遥。人生的旅途中，最美的风景往往在转角处等待。",
    ctime: "2023-09-19 08:52:47",
    like: 98,
    dislike: 2
  },
  {
    cid: 7,
    user: {
      id: 7,
      name: "钱七",
      avatar: "https://s1.aigei.com/src/img/jpg/b1/b132d05d042b4d84a597d04f3017f7bc.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:D_LosBTQ5ZNjigc_9QzEbkkQYrA="
    },
    content: "星河滚烫，你是人间理想。在浩瀚宇宙中，能遇到懂你的人，便是最大的幸运。",
    ctime: "2023-10-25 20:18:39",
    like: 312,
    dislike: 0
  },
  {
    cid: 8,
    user: {
      id: 8,
      name: "孙八",
      avatar: "https://s1.aigei.com/src/img/jpg/51/515495a59ed941858d83c1ecce03c406.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:FMHQQyC_IaSbuAEeE5Ro4vndfgw="
    },
    content: "雨后彩虹，绚丽夺目。经历过风雨的人，更懂得珍惜眼前的美好时光。",
    ctime: "2023-11-02 15:47:22",
    like: 76,
    dislike: 4
  },
  {
    cid: 9,
    user: {
      id: 9,
      name: "周九",
      avatar: "https://s1.aigei.com/src/img/png/36/362a7f770d67436ca1caa9591d6c8029.png?imageMogr2/auto-orient/thumbnail/!282x320r/gravity/Center/crop/282x320/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:kW4o5E80OAQGqMy6cApBgleZTj0="
    },
    content: "琴棋书画诗酒花，柴米油盐酱醋茶。生活本该如此，一半诗意，一半烟火。",
    ctime: "2023-12-10 13:33:58",
    like: 187,
    dislike: 1
  },
  {
    cid: 10,
    user: {
      id: 10,
      name: "吴十",
      avatar: "https://s1.aigei.com/src/img/png/93/933c16ce8ee04fd9a44f01f4eb414396.png?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:b2lWjvYd5pRow0Mn-Z-qYYTbpIE="
    },
    content: "落红不是无情物，化作春泥更护花。生命中每一次失去，都是为了更好的相遇。",
    ctime: "2024-01-05 18:26:41",
    like: 143,
    dislike: 2
  },
  {
    cid: 11,
    user: {
      id: 11,
      name: "郑十一",
      avatar: "https://s1.aigei.com/src/img/png/61/613b68c0de554a9585b4434a8fc75d91.png?imageMogr2/auto-orient/thumbnail/!282x320r/gravity/Center/crop/282x320/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:suNEOxS_KCGKrp2xbwHODFi2G4E="
    },
    content: "月下独酌，对影成三人。孤独不是寂寞，而是一种与自己对话的美好时光。",
    ctime: "2024-02-14 22:10:33",
    like: 267,
    dislike: 0
  },
  {
    cid: 12,
    user: {
      id: 12,
      name: "王十二",
      avatar: "https://static.fotor.com.cn/assets/projects/pages/ae9f19a17b34487f9b6a0f6b27e77546_925c64bb41aa41f9bac557d2a40b45d1_thumb.jpg"
    },
    content: "春风又绿江南岸，明月何时照我还。时光匆匆，唯有美好值得被永远铭记。",
    ctime: "2024-03-08 07:55:19",
    like: 198,
    dislike: 3
  }
];

function App() {
  const currentUser = list[0].user;
  const [type, setType] = useState("hot");
  const [value, setValue] = useState("");
  
  // 新增：从localStorage加载数据，如果没有则使用初始数据
  const [commentList, setCommentList] = useState(() => {
    const savedData = localStorage.getItem('commentList');
    return savedData ? JSON.parse(savedData) : list;
  });
  
  // 新增：从localStorage加载用户互动状态
  const [userInteractions, setUserInteractions] = useState(() => {
    const savedInteractions = localStorage.getItem('userInteractions');
    return savedInteractions ? JSON.parse(savedInteractions) : {};
  });
  
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, cid: null });

  // 新增：保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('commentList', JSON.stringify(commentList));
  }, [commentList]);

  // 新增：保存用户互动状态到localStorage
  useEffect(() => {
    localStorage.setItem('userInteractions', JSON.stringify(userInteractions));
  }, [userInteractions]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 2000);
  };

  const handleTabClick = (type) => {
    setType(type);
    if(type === "hot"){
      setCommentList(_.orderBy(commentList, "like", "desc"));
    }else if(type === "latest"){
      setCommentList(_.orderBy(commentList, "ctime", "desc"));
    }
  };

  const handleDeleteClick = (cid) => {
    setDeleteConfirm({ show: true, cid });
  };

  const confirmDelete = () => {
    setCommentList(commentList.filter((item) => item.cid !== deleteConfirm.cid));
    
    // 删除评论时，同时清理掉该评论的互动记录，避免数据残留
    if (userInteractions[deleteConfirm.cid]) {
      const newInteractions = { ...userInteractions };
      delete newInteractions[deleteConfirm.cid];
      setUserInteractions(newInteractions);
    }

    setDeleteConfirm({ show: false, cid: null });
    showToast('删除成功！', 'success');
  };

  const cancelDelete = () => {
    setDeleteConfirm({ show: false, cid: null });
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
  }

  const handlePublish = () => {
    if (!value.trim()) {
      showToast('请输入评论内容！', 'error');
      return;
    }
    
    try {
      const newComment = {
        cid: Date.now() + Math.random(),
        user: currentUser,
        content: value,
        ctime: new Date().toLocaleString(),
        like: 0,
        dislike: 0
      };
      setCommentList([newComment, ...commentList]);
      setValue("");
      showToast('发布成功！', 'success');
    } catch (error) {
      showToast('发布失败，请重试！', 'error');
    }
  }

  // 新增：处理点赞和踩赞
  const handleVote = (cid, interactionType) => {
    const currentStatus = userInteractions[cid]; 
    
    let newStatus = null;
    if (currentStatus === interactionType) {
      newStatus = null; // 取消操作
    } else {
      newStatus = interactionType; // 切换或新增
    }

    setUserInteractions(prev => {
      const newInteractions = { ...prev };
      if (newStatus) {
        newInteractions[cid] = newStatus;
      } else {
        delete newInteractions[cid];
      }
      return newInteractions;
    });

    setCommentList(prevList => {
      return prevList.map(item => {
        if (item.cid === cid) {
          let newLike = item.like;
          let newDislike = item.dislike;

          if (currentStatus === 'like' && newStatus !== 'like') {
            newLike--;
          } else if (currentStatus === 'dislike' && newStatus !== 'dislike') {
            newDislike--;
          }

          if (newStatus === 'like') {
            newLike++;
          } else if (newStatus === 'dislike') {
            newDislike++;
          }

          return { ...item, like: newLike, dislike: newDislike };
        }
        return item;
      });
    });
  };

  return (
    <div className="App">
      {/* 提示消息 */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* 删除确认对话框 */}
      {deleteConfirm.show && (
        <div className="modal-overlay" onClick={cancelDelete}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <p>确定要删除这条评论吗？</p>
              <div className="modal-buttons">
                <button className="btn-cancel" onClick={cancelDelete}>取消</button>
                <button className="btn-confirm" onClick={confirmDelete}>确认</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* logo */}
      <div className="logo">
        <span title='尚未开发功能'>注册</span>
        <span>|</span>
        <span title='尚未开发功能'>登录</span>
      </div>
      
      {/* 头部 */}
      <header className="header">
        {/* 用户信息 */}
        <div className="header-left">
          <div className="userImg">
            <img src={currentUser.avatar} alt="" />
          </div>
          <span className="current-userName">{currentUser.name}</span>
        </div>
        {/* 列表显示选择 */}
        <ul className="header-right">
          <li className="choice">
            {choice.map((item) => (
              <button
                key={item.type}
                className={ClassNames("choice-item", {
                  active: type === item.type,
                })}
                onClick={() => handleTabClick(item.type)}
              >
                {item.text}
              </button>
            ))}
          </li>
        </ul>
      </header>
      
      {/* 主体 */}
      <main className="comment">
        {/* 发布区 */}
        <div className="comment-input">
          <div className="container">
            {/* 输入评论 */}
            <input
              className="comment-input-content"
              placeholder="请输入评论内容"
              value={value}
              onChange={(e)=>handleValueChange(e)}
            />
            {/* 发布按钮 */}
            <button className="comment-input-button" onClick={handlePublish}>发布</button>
          </div>
        </div>

        {/* 评论列表 */}
        <div className="comments">
          <ul className="comment-list">
            <li>
              {commentList.map((item) => {
                const status = userInteractions[item.cid];
                const isLiked = status === 'like';
                const isDisliked = status === 'dislike';

                return (
                  <div key={item.cid}>
                    <div className="comment-top">
                      {/* 用户头像 */}
                      <div className="userImg">
                        <img className="commment-img" src={item.user.avatar} alt="" />
                      </div>
                      {/* 评论内容 */}
                      <div className="comment-item">
                        <div className="userName">
                          {/* 评论用户的用户名 */}
                          <span className="userName">{item.user.name}</span>
                        </div>
                        <div className="comment-content">
                          {/* 评论文字 */}
                          <span>{item.content}</span>
                        </div>
                      </div>
                    </div>
                    {/* 评论描述 */}
                    <div className="comment-desc">
                      {/* 评论时间 */}
                      <span className="time">{item.ctime}</span>
                      
                      {/* 评论点赞 - 添加点击事件和样式类 */}
                      <span 
                        className={ClassNames("like", { active: isLiked })}
                        onClick={() => handleVote(item.cid, 'like')}
                      >
                        {item.like}
                      </span>
                      
                      {/* 评论否赞 - 添加点击事件和样式类 */}
                      <span 
                        className={ClassNames("dislike", { active: isDisliked })}
                        onClick={() => handleVote(item.cid, 'dislike')}
                      >
                        {item.dislike}
                      </span>

                      {/* 删除按钮 */}
                      {currentUser.id === item.user.id && (
                        <span className="delete-button" onClick={() => handleDeleteClick(item.cid)}>删除</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </li>
          </ul>
          <footer className="comment-footer">
            <hr/>
            <div className="text">
              <span>没有更多了</span>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}


export default App;
