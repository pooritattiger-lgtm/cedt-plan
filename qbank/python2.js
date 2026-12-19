/* คลังโจทย์ Python ชุด 2 (เดือน 5–11) แต่งโดย Claude */
{
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const O = (m, lv, s, o, note = "") => { (globalThis.QO = globalThis.QO || []).push([s, o]);
  return [m, lv, code(s) + "ผลลัพธ์ที่พิมพ์ออกมาคืออะไร", `<pre><code>${esc(o)}</code></pre>${note}`]; };
const W = (m, lv, q, s) => [m, lv, q, code(s)];
const T = (m, lv, q, a) => [m, lv, q, a];
QB.python.push(
O(5,1,`d = {"a": 1, "b": 2}
d["c"] = 3
print(len(d), d["b"])`,`3 2`),
O(5,1,`d = {"x": 10}
print(d.get("y", 0), "x" in d)`,`0 True`),
O(5,1,`t = (1, 2, 3)
a, b, c = t
print(b, len(t))`,`2 3`),
O(5,2,`s = {3, 1, 3, 2, 1}
print(len(s), sorted(s))`,`3 [1, 2, 3]`),
O(5,2,`A = {1, 2, 3, 4}
B = {3, 4, 5}
print(sorted(A & B), sorted(A | B), sorted(A - B))`,`[3, 4] [1, 2, 3, 4, 5] [1, 2]`),
O(5,2,`d = {"ต้น": 80, "ฝน": 95, "บีม": 70}
print(max(d, key=d.get))`,`ฝน`),
O(5,2,`count = {}
for ch in "hello":
    count[ch] = count.get(ch, 0) + 1
print(count["l"], len(count))`,`2 4`),
O(5,2,`d = {"a": 1, "b": 2}
for k, v in d.items():
    print(k, v * 10)`,`a 10
b 20`),
O(5,2,`a, b = 1, 2
a, b = b, a
print(a, b)`,`2 1`),
O(5,3,`d = {}
d.setdefault("x", []).append(1)
d.setdefault("x", []).append(2)
print(d)`,`{'x': [1, 2]}`),
O(5,3,`sq = {n: n * n for n in range(4)}
print(sq)`,`{0: 0, 1: 1, 2: 4, 3: 9}`),
O(5,3,`d = {(1, 2): "จุด A"}
print(d[(1, 2)])`,`จุด A`,`<p>tuple ใช้เป็น key ได้เพราะแก้ไขไม่ได้ แต่ list ใช้ไม่ได้</p>`),
T(5,1,"ข้อใดใช้เป็น key ของ dict ไม่ได้: 5, \"abc\", (1, 2), [1, 2]","[1, 2] เพราะ list แก้ไขได้ (unhashable)"),
T(5,2,"เปิดไฟล์ด้วยโหมด \"w\" กับ \"a\" ต่างกันอย่างไร","\"w\" เขียนทับไฟล์เดิมทั้งหมด · \"a\" เขียนต่อท้ายข้อมูลเดิม"),
T(5,2,"ทำไมควรใช้ with open(...) as f แทน f = open(...)","with ปิดไฟล์ให้อัตโนมัติเมื่อจบบล็อก แม้เกิด error กลางทาง"),
W(5,1,"รับประโยค นับว่าแต่ละคำปรากฏกี่ครั้ง",`count = {}
for w in input().split():
    count[w] = count.get(w, 0) + 1
print(count)`),
W(5,2,"รับเลขสองบรรทัด พิมพ์เลขที่อยู่ในบรรทัดแรกแต่ไม่อยู่ในบรรทัดที่สอง เรียงน้อยไปมาก",`a = set(map(int, input().split()))
b = set(map(int, input().split()))
print(sorted(a - b))`),
W(5,2,"อ่านไฟล์ data.txt แล้วนับจำนวนบรรทัดที่ไม่ว่าง",`with open("data.txt", encoding="utf-8") as f:
    print(sum(1 for line in f if line.strip()))`),
W(5,2,"เขียน list ของ (ชื่อ, คะแนน) ลงไฟล์ CSV บรรทัดละ “ชื่อ,คะแนน”",`rows = [("ต้น", 80), ("ฝน", 95)]
with open("scores.csv", "w", encoding="utf-8") as f:
    for name, s in rows:
        f.write(f"{name},{s}\\n")`),
W(5,3,"รับรายชื่อนักเรียนพร้อมห้อง (ชื่อ ห้อง) n บรรทัด จัดกลุ่มเป็น dict {ห้อง: [ชื่อ, …]}",`n = int(input())
rooms = {}
for _ in range(n):
    name, room = input().split()
    rooms.setdefault(room, []).append(name)
print(rooms)`),
W(5,3,"อ่าน scores.csv (ชื่อ,คะแนน) หาคนที่ได้คะแนนสูงสุด ถ้าไฟล์ไม่มีให้พิมพ์ “ไม่พบไฟล์”",`try:
    best = None
    with open("scores.csv", encoding="utf-8") as f:
        for line in f:
            name, s = line.strip().split(",")
            if best is None or float(s) > best[1]:
                best = (name, float(s))
    print(best)
except FileNotFoundError:
    print("ไม่พบไฟล์")`),
W(5,3,"รับข้อความยาว แล้วพิมพ์ 3 คำที่พบบ่อยที่สุดพร้อมจำนวน",`from collections import Counter
c = Counter(input().lower().split())
for w, n in c.most_common(3):
    print(w, n)`),
O(6,1,`a = [5, 3, 8, 1]
a.sort(reverse=True)
print(a)`,`[8, 5, 3, 1]`),
O(6,2,`people = [("ต้น", 80), ("ฝน", 95), ("บีม", 80)]
print(sorted(people, key=lambda p: (-p[1], p[0])))`,`[('ฝน', 95), ('ต้น', 80), ('บีม', 80)]`),
O(6,2,`def bs(a, x):
    lo, hi = 0, len(a) - 1
    steps = 0
    while lo <= hi:
        steps += 1
        mid = (lo + hi) // 2
        if a[mid] == x: return steps
        if a[mid] < x: lo = mid + 1
        else: hi = mid - 1
    return -1
print(bs([1, 3, 5, 7, 9, 11, 13], 11))`,`2`,`<p>รอบ 1 ดู 7 · รอบ 2 ดู 11 เจอ</p>`),
O(6,3,`a = [4, 2, 5, 1]
swaps = 0
for i in range(len(a)):
    for j in range(len(a) - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
            swaps += 1
print(a, swaps)`,`[1, 2, 4, 5] 4`),
T(6,1,"binary search ใช้ได้กับข้อมูลแบบใด","ข้อมูลที่เรียงลำดับแล้วเท่านั้น"),
T(6,1,"ค้นหาข้อมูล 1,000,000 ตัวด้วย binary search ใช้ไม่เกินประมาณกี่รอบ","ประมาณ 20 รอบ เพราะ 2²⁰ ≈ 1,000,000"),
T(6,2,"Big-O ของการวนลูปซ้อนสองชั้น ชั้นละ n รอบ","O(n²)"),
T(6,2,"Big-O ของ x in list และ x in set","list เป็น O(n) · set เป็น O(1) โดยเฉลี่ย"),
T(6,2,"เรียง 3n² + 100n + 5 ตามสัญกรณ์ Big-O","O(n²) ตัดค่าคงที่และพจน์ที่โตช้ากว่า"),
T(6,2,"ลูป while n &gt; 1: n //= 2 มี Big-O เท่าไร","O(log n) เพราะลดครึ่งทุกรอบ"),
T(6,3,"n = 10⁵ และโปรแกรมเป็น O(n²) Python ประมาณ 10⁷ ขั้นต่อวินาที จะทันเวลา 1 วินาทีไหม","ไม่ทัน 10¹⁰ ขั้นใช้ราว 1,000 วินาที ต้องหาอัลกอริทึม O(n log n) หรือดีกว่า"),
T(6,3,"bubble sort กรณีดีที่สุด (ข้อมูลเรียงแล้ว) ถ้ามีการหยุดเมื่อไม่มีการสลับ ใช้เวลาเท่าไร","O(n) วนรอบเดียวแล้วพบว่าไม่มีการสลับจึงหยุด"),
W(6,1,"เขียน linear_search(a, x) คืนตำแหน่งแรกที่เจอ หรือ −1",`def linear_search(a, x):
    for i, v in enumerate(a):
        if v == x:
            return i
    return -1`),
W(6,2,"เขียน insertion sort",`def insertion_sort(a):
    a = a[:]
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a`),
W(6,2,"รับ list เลข หาเลขที่ซ้ำตัวแรกให้ได้ใน O(n)",`def first_dup(a):
    seen = set()
    for x in a:
        if x in seen:
            return x
        seen.add(x)
    return None`),
W(6,3,"เขียน merge sort",`def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    L, R = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: out.append(L[i]); i += 1
        else: out.append(R[j]); j += 1
    return out + L[i:] + R[j:]      # O(n log n)`),
W(6,3,"หาตำแหน่งแรกที่ค่า ≥ x ใน list ที่เรียงแล้ว (lower bound) ด้วย binary search",`def lower_bound(a, x):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x: lo = mid + 1
        else: hi = mid
    return lo          # เทียบเท่า bisect.bisect_left(a, x)`),
W(6,3,"list ที่เรียงแล้ว หาคู่ที่รวมกันได้ target ด้วย two pointers ใน O(n)",`def pair_sum(a, target):
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == target: return a[i], a[j]
        if s < target: i += 1
        else: j -= 1
    return None`),
O(7,1,`class Dog:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return self.name + " says woof"
print(Dog("Max").speak())`,`Max says woof`),
O(7,2,`class Counter:
    def __init__(self):
        self.n = 0
    def inc(self):
        self.n += 1
c = Counter()
c.inc(); c.inc(); c.inc()
print(c.n)`,`3`),
O(7,2,`class P:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __str__(self):
        return f"({self.x}, {self.y})"
print(P(1, 2))`,`(1, 2)`),
O(7,2,`class A:
    def hi(self): return "A"
class B(A):
    pass
class C(A):
    def hi(self): return "C"
print(B().hi(), C().hi())`,`A C`,`<p>B สืบทอด hi จาก A ส่วน C override</p>`),
O(7,3,`class A:
    count = 0
    def __init__(self):
        A.count += 1
a, b, c = A(), A(), A()
print(A.count)`,`3`,`<p>count เป็นตัวแปรของคลาส ใช้ร่วมกันทุกอ็อบเจกต์</p>`),
O(7,3,`class Base:
    def __init__(self, x):
        self.x = x
class Child(Base):
    def __init__(self, x, y):
        super().__init__(x)
        self.y = y
c = Child(1, 2)
print(c.x + c.y)`,`3`),
O(7,3,`class V:
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, o): return V(self.x + o.x, self.y + o.y)
    def __repr__(self): return f"V({self.x}, {self.y})"
print(V(1, 2) + V(3, 4))`,`V(4, 6)`),
T(7,1,"self ใน method หมายถึงอะไร","อ็อบเจกต์ตัวที่เรียก method นั้นเอง"),
T(7,1,"__init__ ทำหน้าที่อะไร","constructor ทำงานอัตโนมัติตอนสร้างอ็อบเจกต์ ใช้กำหนดค่าเริ่มต้นของ attribute"),
T(7,2,"หลักการ 4 ข้อของ OOP มีอะไรบ้าง","Encapsulation · Inheritance · Polymorphism · Abstraction"),
T(7,2,"Polymorphism คืออะไร ยกตัวอย่าง","เรียก method ชื่อเดียวกันแต่ได้พฤติกรรมต่างกันตามชนิดอ็อบเจกต์ เช่น shape.area() ของ Circle กับ Rect คำนวณต่างกัน"),
W(7,1,"สร้าง class Circle มี r และ method area()",`import math
class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2`),
W(7,2,"สร้าง class BankAccount ที่ถอนเงินเกินยอดไม่ได้ (คืน False)",`class BankAccount:
    def __init__(self, balance=0):
        self.balance = balance
    def deposit(self, x):
        self.balance += x
    def withdraw(self, x):
        if x > self.balance:
            return False
        self.balance -= x
        return True`),
W(7,2,"สร้าง class Queue มี enqueue, dequeue, is_empty",`from collections import deque
class Queue:
    def __init__(self): self._q = deque()
    def enqueue(self, x): self._q.append(x)
    def dequeue(self): return self._q.popleft()
    def is_empty(self): return not self._q`),
W(7,3,"สร้าง class Fraction เก็บเศษส่วนแบบตัดทอนแล้ว และบวกกันได้ด้วย +",`from math import gcd
class Fraction:
    def __init__(self, n, d):
        g = gcd(n, d)
        self.n, self.d = n // g, d // g
    def __add__(self, o):
        return Fraction(self.n * o.d + o.n * self.d, self.d * o.d)
    def __str__(self):
        return f"{self.n}/{self.d}"

print(Fraction(1, 2) + Fraction(1, 3))   # 5/6`),
W(7,3,"สร้าง class LinkedList แบบง่าย มี push_front และแปลงเป็น list",`class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt
class LinkedList:
    def __init__(self): self.head = None
    def push_front(self, v): self.head = Node(v, self.head)
    def to_list(self):
        out, cur = [], self.head
        while cur:
            out.append(cur.val); cur = cur.next
        return out`),
T(8,1,"ใน tkinter คำสั่ง root.mainloop() ทำหน้าที่อะไร","เริ่มวงรอเหตุการณ์ (event loop) ให้หน้าต่างแสดงและตอบสนองการคลิกหรือพิมพ์"),
T(8,1,"game loop ใน pygame มีขั้นหลัก 3 ขั้นอะไรบ้าง","รับ input (event) → อัปเดตสถานะเกม → วาดหน้าจอใหม่"),
T(8,2,"clock.tick(60) ใน pygame มีไว้ทำอะไร","จำกัดให้ลูปวิ่งไม่เกิน 60 เฟรมต่อวินาที เกมจึงเร็วเท่ากันทุกเครื่อง"),
T(8,2,"ถ้าลืม pygame.display.flip() จะเกิดอะไรขึ้น","หน้าจอไม่อัปเดต สิ่งที่วาดในเฟรมนั้นจะไม่แสดง"),
T(8,2,"ใน tkinter ปุ่ม Button(command=calc()) ต่างจาก command=calc อย่างไร","calc() เรียกฟังก์ชันทันทีตอนสร้างปุ่ม ส่วน calc ส่งฟังก์ชันไปให้เรียกเมื่อกดปุ่ม ที่ถูกคือ command=calc"),
T(8,2,"ตรวจการชนกันของสี่เหลี่ยมสองอันใน pygame ใช้คำสั่งอะไร","rect1.colliderect(rect2)"),
W(8,2,"tkinter: ทำปุ่มที่กดแล้วนับจำนวนครั้งแสดงบน Label",`import tkinter as tk
root = tk.Tk()
n = 0
def click():
    global n
    n += 1
    lbl.config(text=f"กดแล้ว {n} ครั้ง")
lbl = tk.Label(root, text="กดแล้ว 0 ครั้ง"); lbl.pack()
tk.Button(root, text="กด", command=click).pack()
root.mainloop()`),
W(8,3,"pygame: ทำให้ลูกบอลเด้งกลับเมื่อชนขอบจอซ้ายขวา",`ball = pygame.Rect(100, 100, 20, 20)
vx = 5
# ในลูป
ball.x += vx
if ball.left <= 0 or ball.right >= WIDTH:
    vx = -vx`),
W(8,3,"pygame: นับเวลาถอยหลัง 30 วินาที หมดเวลาให้จบเกม",`start = pygame.time.get_ticks()
# ในลูป
left = 30 - (pygame.time.get_ticks() - start) // 1000
if left <= 0:
    running = False`),
T(8,3,"ทำไมไม่ควรใช้ time.sleep() ยาวๆ ในโปรแกรม GUI","จะทำให้ event loop หยุด หน้าต่างค้างไม่ตอบสนอง ควรใช้ root.after() หรือจับเวลาในลูปแทน"),
T(9,1,"pandas อ่านไฟล์ CSV ด้วยคำสั่งอะไร","pd.read_csv(\"ชื่อไฟล์.csv\")"),
T(9,1,"df.head() ทำอะไร","แสดง 5 แถวแรกของตาราง"),
T(9,1,"เลือกคอลัมน์ math จาก DataFrame df เขียนอย่างไร","df[\"math\"]"),
T(9,2,"กรองแถวที่ math ≥ 80 และ room เป็น 5/1","df[(df[\"math\"] &gt;= 80) &amp; (df[\"room\"] == \"5/1\")] ต้องใช้ &amp; และวงเล็บแต่ละเงื่อนไข"),
T(9,2,"หาค่าเฉลี่ยคะแนน math แยกตามห้อง","df.groupby(\"room\")[\"math\"].mean()"),
T(9,2,"เรียงตาราง df ตามคอลัมน์ total จากมากไปน้อย","df.sort_values(\"total\", ascending=False)"),
T(9,2,"นับว่าแต่ละเกรดมีกี่คน","df[\"grade\"].value_counts()"),
T(9,2,"ต้องการดูแนวโน้มคะแนนตามเดือน ควรใช้กราฟแบบใด","กราฟเส้น plt.plot()"),
T(9,2,"ต้องการเปรียบเทียบยอดขายของ 5 สาขา ควรใช้กราฟแบบใด","กราฟแท่ง plt.bar()"),
T(9,3,"ข้อมูลมีค่าว่าง (NaN) ในคอลัมน์ score จะเติมด้วยค่าเฉลี่ยอย่างไร","df[\"score\"] = df[\"score\"].fillna(df[\"score\"].mean())"),
T(9,3,"df.describe() ให้ข้อมูลอะไรบ้าง","count, mean, std, min, ควอร์ไทล์ 25% 50% 75% และ max ของทุกคอลัมน์ตัวเลข"),
W(9,2,"เพิ่มคอลัมน์ total = math + eng แล้วแสดง 3 อันดับแรก",`df["total"] = df["math"] + df["eng"]
print(df.sort_values("total", ascending=False).head(3))`),
W(9,3,"ทำกราฟแท่งคะแนนเฉลี่ยแต่ละห้อง พร้อมชื่อแกน",`import matplotlib.pyplot as plt
avg = df.groupby("room")["math"].mean()
plt.bar(avg.index, avg.values)
plt.xlabel("room"); plt.ylabel("average math")
plt.title("Math by room")
plt.show()`),
W(9,3,"สร้างกราฟจุด math กับ eng และหาค่าสหสัมพันธ์",`plt.scatter(df["math"], df["eng"])
plt.xlabel("math"); plt.ylabel("eng")
plt.show()
print(df["math"].corr(df["eng"]))`),
T(10,1,"git init ทำอะไร","สร้าง repository ใหม่ในโฟลเดอร์นั้น เริ่มเก็บประวัติการแก้ไข"),
T(10,1,"commit คืออะไร","จุดบันทึก (snapshot) ของไฟล์ ณ เวลานั้น พร้อมข้อความอธิบาย ย้อนกลับมาดูได้เสมอ"),
T(10,1,"ลำดับคำสั่งเพื่อบันทึกไฟล์ที่แก้ไขแล้วส่งขึ้น GitHub","git add . → git commit -m \"ข้อความ\" → git push"),
T(10,2,"git status กับ git log ต่างกันอย่างไร","status ดูว่าไฟล์ไหนแก้หรือยังไม่ได้ add · log ดูประวัติ commit ที่ผ่านมา"),
T(10,2,".gitignore ใช้ทำอะไร","บอก git ว่าไม่ต้องติดตามไฟล์ใด เช่น __pycache__/ ไฟล์ข้อมูลส่วนตัว ไฟล์ตั้งค่าที่มีรหัส"),
T(10,2,"git clone ใช้เมื่อไร","คัดลอก repository จาก GitHub ลงเครื่องครั้งแรก"),
T(10,2,"git pull ใช้เมื่อไร","ดึงการเปลี่ยนแปลงล่าสุดจาก GitHub มารวมในเครื่อง"),
T(10,2,"ข้อความ commit ที่ดีควรเป็นอย่างไร ยกตัวอย่าง","สั้น บอกว่าทำอะไร เช่น “เพิ่มระบบบันทึกคะแนนสูงสุด” ดีกว่า “แก้ไข” หรือ “update”"),
T(10,3,"branch ใช้ทำอะไร","แยกสายการพัฒนา ทดลองฟีเจอร์ใหม่โดยไม่กระทบโค้ดหลัก แล้วค่อย merge กลับเมื่อเสร็จ"),
T(10,3,"เผลอ commit รหัสผ่านขึ้น GitHub สาธารณะ ควรทำอย่างไรก่อน","เปลี่ยนรหัสผ่านหรือยกเลิก token นั้นทันที เพราะลบไฟล์ทีหลังประวัติก็ยังมีอยู่ แล้วค่อยลบออกจากประวัติและเพิ่มใน .gitignore"),
T(10,3,"README.md ที่ดีควรมีอะไรบ้าง","โปรเจกต์ทำอะไร · ภาพหน้าจอ · วิธีติดตั้งและรัน · เทคโนโลยีที่ใช้ · สิ่งที่ได้เรียนรู้หรือจะพัฒนาต่อ"),
T(10,3,"merge conflict เกิดขึ้นเมื่อไร และแก้อย่างไร","เมื่อสองฝั่งแก้บรรทัดเดียวกันต่างกัน git ใส่เครื่องหมาย &lt;&lt;&lt;&lt;&lt;&lt;&lt; ======= &gt;&gt;&gt;&gt;&gt;&gt;&gt; ให้ เลือกหรือรวมโค้ดที่ถูก ลบเครื่องหมาย แล้ว add และ commit"),
O(11,1,`import sys
print(sum(range(1, 101)))`,`5050`),
O(11,2,`a = [3, 1, 4, 1, 5]
pre = [0]
for x in a:
    pre.append(pre[-1] + x)
print(pre[4] - pre[1])`,`6`,`<p>ผลรวม a[1..3] = 1 + 4 + 1</p>`),
O(11,2,`from collections import Counter
c = Counter("mississippi")
print(c["s"], c.most_common(1))`,`4 [('i', 4)]`,`<p>i และ s มี 4 เท่ากัน most_common คืนตัวที่พบก่อน</p>`),
O(11,3,`from functools import lru_cache
@lru_cache(None)
def f(n):
    return n if n < 2 else f(n - 1) + f(n - 2)
print(f(30))`,`832040`),
O(11,3,`import bisect
a = [1, 3, 3, 5, 8]
print(bisect.bisect_left(a, 3), bisect.bisect_right(a, 3))`,`1 3`),
T(11,1,"ผลตรวจ Time Limit Exceeded หมายถึงอะไร","โปรแกรมทำงานช้าเกินเวลาที่กำหนด ต้องใช้อัลกอริทึมที่เร็วขึ้นหรืออ่านข้อมูลให้เร็วขึ้น"),
T(11,2,"ทำไมใช้ sys.stdin.readline แทน input ในโจทย์ข้อมูลเยอะ","อ่านได้เร็วกว่ามากเมื่อมีหลายแสนบรรทัด"),
T(11,2,"prefix sum ช่วยอะไร","ตอบผลรวมช่วง [l, r] ได้ใน O(1) หลังเตรียมข้อมูล O(n)"),
W(11,2,"รับ n แล้วพิมพ์จำนวนเฉพาะทั้งหมดที่ไม่เกิน n ด้วยตะแกรงเอราทอสเทนีส",`n = int(input())
p = [True] * (n + 1)
p[0] = False
if n >= 1: p[1] = False
for i in range(2, int(n ** 0.5) + 1):
    if p[i]:
        for j in range(i * i, n + 1, i):
            p[j] = False
print(*[i for i in range(n + 1) if p[i]])`),
W(11,2,"หาผลรวมช่วงย่อยที่ติดกันที่มากที่สุด (Kadane)",`a = list(map(int, input().split()))
best = cur = a[0]
for x in a[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)
print(best)`),
W(11,2,"นับจำนวนเกาะใน grid (# เป็นแผ่นดิน . เป็นน้ำ เชื่อมกันแนวตั้งแนวนอน)",`R, C = map(int, input().split())
g = [list(input()) for _ in range(R)]
def sink(r, c):
    stack = [(r, c)]
    while stack:
        r, c = stack.pop()
        if 0 <= r < R and 0 <= c < C and g[r][c] == "#":
            g[r][c] = "."
            stack += [(r+1, c), (r-1, c), (r, c+1), (r, c-1)]
count = 0
for r in range(R):
    for c in range(C):
        if g[r][c] == "#":
            count += 1
            sink(r, c)
print(count)`),
W(11,3,"เหรียญมีค่า coins ทอนเงิน amount ด้วยจำนวนเหรียญน้อยที่สุด (DP)",`coins = list(map(int, input().split()))
amount = int(input())
INF = float("inf")
dp = [0] + [INF] * amount
for x in range(1, amount + 1):
    for c in coins:
        if c <= x and dp[x - c] + 1 < dp[x]:
            dp[x] = dp[x - c] + 1
print(dp[amount] if dp[amount] < INF else -1)`),
W(11,3,"หาความยาว longest increasing subsequence ใน O(n log n)",`import bisect
a = list(map(int, input().split()))
tails = []
for x in a:
    i = bisect.bisect_left(tails, x)
    if i == len(tails): tails.append(x)
    else: tails[i] = x
print(len(tails))`),
W(11,3,"หาเส้นทางสั้นที่สุดในกราฟถ่วงน้ำหนัก (Dijkstra) จากโหนด 1",`import heapq
n, m = map(int, input().split())
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v, w = map(int, input().split())
    adj[u].append((v, w)); adj[v].append((u, w))
dist = [float("inf")] * (n + 1)
dist[1] = 0
pq = [(0, 1)]
while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in adj[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            heapq.heappush(pq, (dist[v], v))
print(*dist[1:])`),
W(11,3,"ปัญหาเป้ 0/1: ของ n ชิ้น น้ำหนัก w ราคา v เป้รับได้ W หาราคารวมสูงสุด",`n, W = map(int, input().split())
dp = [0] * (W + 1)
for _ in range(n):
    w, v = map(int, input().split())
    for c in range(W, w - 1, -1):
        dp[c] = max(dp[c], dp[c - w] + v)
print(dp[W])`)
);
}
{
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const O = (m, lv, s, o, note = "") => { (globalThis.QO = globalThis.QO || []).push([s, o]);
  return [m, lv, code(s) + "ผลลัพธ์ที่พิมพ์ออกมาคืออะไร", `<pre><code>${esc(o)}</code></pre>${note}`]; };
QB.python.push(
O(2,1,`print("ab" * 3)`,`ababab`),
O(3,2,`s = "  CEDT  "
print("[" + s.strip() + "]", len(s))`,`[CEDT] 8`),
O(4,2,`def f(*args):
    return sum(args)
print(f(1, 2, 3, 4))`,`10`),
O(5,2,`a = [1, 2, 3]
b = ["x", "y", "z"]
print(dict(zip(b, a)))`,`{'x': 1, 'y': 2, 'z': 3}`),
O(6,3,`a = [5, 1, 4]
print(sorted(a, key=lambda x: -x), min(a, key=lambda x: abs(x - 3)))`,`[5, 4, 1] 4`,`<p>|4 − 3| = 1 ใกล้ 3 ที่สุด</p>`),
O(11,3,`try:
    x = int("12a")
except ValueError:
    x = -1
finally:
    print("done")
print(x)`,`done
-1`)
);
}
