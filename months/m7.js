/* เดือน 7 */
MD[7] = {
math:{
 title:"เดือน 7 คณิต: จำนวนเชิงซ้อนและภาคตัดกรวย",
 intro:"จำนวนเชิงซ้อนขยายระบบจำนวนให้แก้สมการได้ทุกสมการ ส่วนภาคตัดกรวยต่อยอดจากเรขาคณิตวิเคราะห์เดือน 5 สองบทนี้ออกข้อสอบ A-Level เกือบทุกปี",
 lessons:[
 ["7.1","จำนวนเชิงซ้อน",`<div class="formula"><div>i² = −1   z = a + bi (a = ส่วนจริง, b = ส่วนจินตภาพ)</div><div>สังยุค z̄ = a − bi      z · z̄ = a² + b²</div><div>ขนาด |z| = √(a² + b²)      |z₁z₂| = |z₁||z₂|</div><div>หาร: (a + bi)/(c + di) คูณบนล่างด้วย (c − di)</div><div>รูปเชิงขั้ว z = r(cos θ + i sin θ)</div><div>เดอมัวฟร์: zⁿ = rⁿ(cos nθ + i sin nθ)</div></div>
 <ul><li>กำลังของ i วนทุก 4: i, −1, −i, 1 · หา iⁿ ใช้เศษจาก n ÷ 4</li>
 <li>สมการกำลังสองที่ b² − 4ac &lt; 0 มีรากเป็นสังยุคกัน</li>
 <li>คูณเชิงขั้ว: ขนาดคูณกัน มุมบวกกัน · หาร: ขนาดหารกัน มุมลบกัน</li></ul>
 <p class="tip"><b>ระวัง:</b> √(−4) × √(−9) = 2i × 3i = −6 ไม่ใช่ √36 = 6</p>`],
 ["7.2","ภาคตัดกรวย",`<div class="scroll"><table class="stack"><thead><tr><th>รูป</th><th>สมการมาตรฐาน</th><th>จำ</th></tr></thead><tbody>
 <tr><td><b>วงกลม</b></td><td>(x − h)² + (y − k)² = r²</td><td>ศูนย์กลาง (h, k) รัศมี r</td></tr>
 <tr><td><b>พาราโบลา</b></td><td>(y − k)² = 4c(x − h) หรือ (x − h)² = 4c(y − k)</td><td>จุดยอด (h, k) โฟกัสห่างจุดยอด c · ลาตัสเรกตัมยาว |4c|</td></tr>
 <tr><td><b>วงรี</b></td><td>(x − h)²/a² + (y − k)²/b² = 1, a &gt; b</td><td>c² = a² − b² · แกนเอกยาว 2a</td></tr>
 <tr><td><b>ไฮเพอร์โบลา</b></td><td>(x − h)²/a² − (y − k)²/b² = 1</td><td>c² = a² + b² · เส้นกำกับ y − k = ±(b/a)(x − h)</td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li>สมการรูปทั่วไป x² + y² + Dx + Ey + F = 0 ให้ <b>ทำกำลังสองสมบูรณ์</b> เพื่อหาจุดศูนย์กลางและรัศมี</li>
 <li>ดูชนิดจากรูปทั่วไป: x² กับ y² สัมประสิทธิ์เท่ากัน = วงกลม · มีตัวเดียว = พาราโบลา · เครื่องหมายเดียวกัน = วงรี · ต่างเครื่องหมาย = ไฮเพอร์โบลา</li></ul>
 <p class="tip"><b>จำวงรีกับไฮเพอร์โบลา:</b> วงรี “ลบ” (c² = a² − b²) ไฮเพอร์โบลา “บวก” (c² = a² + b²) สลับกับเครื่องหมายในสมการ</p>`]
 ],
 pass:9,
 ex:[
 ["(2 + 3i) + (1 − 5i) = ?","3 − 2i"],
 ["(2 + 3i)(1 − i) = ?","2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i"],
 ["จงหา i²⁰²⁷","2027 ÷ 4 เหลือเศษ 3 ได้ i³ = −i"],
 ["(3 + 4i)/(1 + 2i) = ?","คูณ (1 − 2i): (3 − 6i + 4i + 8)/(1 + 4) = (11 − 2i)/5"],
 ["จงหา |5 − 12i|","√(25 + 144) = 13"],
 ["จงแก้สมการ x² + 2x + 5 = 0","x = (−2 ± √(4 − 20))/2 = −1 ± 2i"],
 ["เขียน 1 + i ในรูปเชิงขั้ว แล้วหา (1 + i)⁸","√2(cos 45° + i sin 45°) · (√2)⁸(cos 360° + i sin 360°) = 16"],
 ["จงหาจุดศูนย์กลางและรัศมีของ x² + y² − 4x + 6y − 3 = 0","(x − 2)² + (y + 3)² = 3 + 4 + 9 = 16 ได้ศูนย์กลาง (2, −3) รัศมี 4"],
 ["พาราโบลา y² = 8x มีโฟกัสและไดเรกตริกซ์อะไร","4c = 8 ได้ c = 2 · โฟกัส (2, 0) · ไดเรกตริกซ์ x = −2"],
 ["วงรี x²/25 + y²/9 = 1 มีโฟกัสที่ไหน และแกนเอกยาวเท่าไร","c² = 25 − 9 = 16 ได้ c = 4 · โฟกัส (±4, 0) · แกนเอกยาว 2a = 10"],
 ["ไฮเพอร์โบลา x²/16 − y²/9 = 1 มีเส้นกำกับอะไร และโฟกัสที่ไหน","y = ±(3/4)x · c² = 16 + 9 = 25 ได้โฟกัส (±5, 0)"],
 ["สมการ 4x² + 9y² − 36 = 0 เป็นกราฟรูปอะไร","x²/9 + y²/4 = 1 เป็นวงรี (สัมประสิทธิ์ x², y² เครื่องหมายเดียวกันแต่ไม่เท่ากัน)"]
 ]
},
python:{
 title:"เดือน 7 Python: การเขียนโปรแกรมเชิงวัตถุ (OOP)",
 intro:"OOP คือการรวมข้อมูลกับคำสั่งที่เกี่ยวข้องไว้เป็น “วัตถุ” ใช้ในโปรแกรมขนาดใหญ่ทุกตัว รวมถึงเกมในเดือน 8 และวิชา Data Structures ในปีแรกของ CEDT",
 lessons:[
 ["7.1","class, object และ method",code(`class BankAccount:
    def __init__(self, owner, balance=0):   # constructor
        self.owner = owner                  # attribute
        self.balance = balance

    def deposit(self, amount):              # method
        if amount <= 0:
            raise ValueError("ต้องฝากมากกว่า 0")
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("เงินไม่พอ")
            return False
        self.balance -= amount
        return True

    def __str__(self):                      # ใช้ตอน print
        return f"{self.owner}: {self.balance:,} บาท"

a = BankAccount("ต้น", 500)
a.deposit(300)
a.withdraw(1000)    # เงินไม่พอ
print(a)            # ต้น: 800 บาท`)+
 `<p class="tip"><b>เข้าใจ self:</b> self คือ “วัตถุตัวนี้เอง” a.deposit(300) Python แปลงเป็น BankAccount.deposit(a, 300) ให้อัตโนมัติ</p>`],
 ["7.2","Inheritance และ Polymorphism",code(`class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."

class Dog(Animal):          # Dog สืบทอดจาก Animal
    def speak(self):        # override
        return "โฮ่ง"

class Cat(Animal):
    def speak(self):
        return "เหมียว"

for pet in [Dog("ถุงทอง"), Cat("ส้มจี๊ด")]:
    print(pet.name, pet.speak())   # เรียกชื่อเดียว ได้ผลต่างกัน

class SavingAccount(BankAccount):
    def __init__(self, owner, balance=0, rate=0.02):
        super().__init__(owner, balance)   # เรียก constructor แม่
        self.rate = rate
    def add_interest(self):
        self.balance += self.balance * self.rate`)+
 `<p class="tip"><b>หลัก 4 ข้อของ OOP:</b> Encapsulation (ซ่อนรายละเอียดไว้ใน class) · Inheritance (สืบทอด) · Polymorphism (ชื่อเดียวหลายพฤติกรรม) · Abstraction (ให้ผู้ใช้เห็นเฉพาะที่จำเป็น)</p>`]
 ],
 pass:5,
 ex:[
 ["สร้าง class Rectangle มี width, height และ method area() กับ perimeter()",code(`class Rectangle:
    def __init__(self, w, h):
        self.width, self.height = w, h
    def area(self):
        return self.width * self.height
    def perimeter(self):
        return 2 * (self.width + self.height)

r = Rectangle(3, 4)
print(r.area(), r.perimeter())   # 12 14`)],
 ["เพิ่ม __str__ ให้ Rectangle แสดงเป็น “Rectangle(3x4)”",code(`    def __str__(self):
        return f"Rectangle({self.width}x{self.height})"`)],
 ["สร้าง class Student เก็บชื่อและ list คะแนน มี method add(score) และ average()",code(`class Student:
    def __init__(self, name):
        self.name = name
        self.scores = []
    def add(self, s):
        self.scores.append(s)
    def average(self):
        return sum(self.scores) / len(self.scores) if self.scores else 0`)],
 ["สร้าง Square ที่สืบทอดจาก Rectangle โดยรับด้านเดียว",code(`class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

print(Square(5).area())   # 25`)],
 ["สร้าง class Shape ที่มี area() คืน 0 และ Circle กับ Rectangle ที่ override แล้ววนหาพื้นที่รวมของรูปหลายรูป",code(`import math

class Shape:
    def area(self): return 0

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return math.pi * self.r ** 2

class Rect(Shape):
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self): return self.w * self.h

shapes = [Circle(1), Rect(2, 3), Circle(2)]
print(round(sum(s.area() for s in shapes), 2))`)],
 ["สร้าง class Stack มี push, pop, peek, is_empty (ใช้ list ข้างใน)",code(`class Stack:
    def __init__(self): self._items = []
    def push(self, x): self._items.append(x)
    def pop(self): return self._items.pop()
    def peek(self): return self._items[-1]
    def is_empty(self): return not self._items
    def __len__(self): return len(self._items)`)],
 ["ใช้ Stack จากข้อ 6 ตรวจว่าวงเล็บ “(()())” สมดุลหรือไม่",code(`def balanced(s):
    st = Stack()
    for ch in s:
        if ch == "(":
            st.push(ch)
        elif ch == ")":
            if st.is_empty():
                return False
            st.pop()
    return st.is_empty()

print(balanced("(()())"), balanced("(()"))   # True False`)]
 ],
 exNote:"เขียนต่างจากเฉลยได้ ถ้าลองหลายค่าแล้วผลถูกก็ใช้ได้",
 project:{t:"มินิโปรเจกต์: ระบบห้องสมุดเล็กๆ",
  d:"ทำ class Book (ชื่อ ผู้แต่ง ยืมอยู่หรือไม่) class Member (ชื่อ หนังสือที่ยืม ไม่เกิน 3 เล่ม) และ class Library ที่มี add_book, find(คำค้น), borrow(member, title), give_back(member, title) แล้วเขียนเมนูข้อความให้ใช้งานได้ ใช้แนวคิดนี้ต่อในโปรเจกต์เดือน 8",
  a:code(`class Book:
    def __init__(self, title, author):
        self.title, self.author = title, author
        self.borrowed = False
    def __str__(self):
        s = "ถูกยืม" if self.borrowed else "ว่าง"
        return f"{self.title} - {self.author} ({s})"

class Member:
    LIMIT = 3
    def __init__(self, name):
        self.name = name
        self.books = []

class Library:
    def __init__(self):
        self.books = {}
    def add_book(self, title, author):
        self.books[title] = Book(title, author)
    def find(self, word):
        return [b for b in self.books.values() if word in b.title]
    def borrow(self, m, title):
        b = self.books.get(title)
        if not b or b.borrowed:
            return "ไม่มีหรือถูกยืมแล้ว"
        if len(m.books) >= Member.LIMIT:
            return "ยืมครบ 3 เล่มแล้ว"
        b.borrowed = True
        m.books.append(b)
        return "ยืมสำเร็จ"
    def give_back(self, m, title):
        for b in m.books:
            if b.title == title:
                b.borrowed = False
                m.books.remove(b)
                return "คืนสำเร็จ"
        return "ไม่ได้ยืมเล่มนี้"

lib = Library()
lib.add_book("Python เบื้องต้น", "ก")
lib.add_book("คณิต A-Level", "ข")
me = Member("ต้น")
print(lib.borrow(me, "Python เบื้องต้น"))
for b in lib.find(""):
    print(b)`)}
},
tpat3:{
 title:"เดือน 7 TPAT3: คาน รอก เฟือง และความถนัดเชิงช่าง",
 intro:"พาร์ทความถนัดเชิงกลใน TPAT3 ถามเรื่องกลไกง่ายๆ ที่ต้องมองภาพให้ออก ใช้สูตรน้อยแต่ต้องเข้าใจทิศการหมุนและการได้เปรียบเชิงกล",
 lessons:[
 ["7.1","คานและรอก",`<div class="formula"><div>สมดุลของคาน: ผลรวมโมเมนต์ทวนเข็ม = ผลรวมโมเมนต์ตามเข็ม</div><div>โมเมนต์ = แรง × ระยะตั้งฉากจากจุดหมุน</div><div>การได้เปรียบเชิงกล MA = แรงที่ได้ (น้ำหนักวัตถุ) / แรงที่ออก</div></div>
 <ul><li><b>รอกเดี่ยวตายตัว:</b> ไม่ผ่อนแรง (MA = 1) แค่เปลี่ยนทิศของแรง</li>
 <li><b>รอกเดี่ยวเคลื่อนที่:</b> ผ่อนแรงครึ่งหนึ่ง (MA = 2) แต่ต้องดึงเชือกยาวเป็น 2 เท่า</li>
 <li><b>ระบบรอกหลายตัว:</b> MA = จำนวนเส้นเชือกที่ดึงรอกเคลื่อนที่ขึ้น</li>
 <li><b>กฎทอง:</b> ผ่อนแรงได้เท่าไร ต้องเสียระยะทางเท่านั้น (งานเท่าเดิม ถ้าไม่มีแรงเสียดทาน)</li></ul>
 <p class="tip"><b>เชื่อมเดือน 4:</b> นี่คือโมเมนต์และงานที่เรียนไปแล้ว ต่างกันแค่โจทย์เป็นรูปเครื่องกล</p>`],
 ["7.2","เฟือง สายพาน และกลไกอื่น",`<ul><li><b>เฟืองขบกัน</b> หมุนทิศตรงข้าม · เฟืองที่ต่อด้วยสายพานตรงหมุนทิศเดียวกัน · สายพานไขว้หมุนตรงข้าม</li>
 <li>เฟืองต่อเรียงกัน: ตัวที่ 1, 3, 5 หมุนทิศเดียวกัน ตัวที่ 2, 4 หมุนสวน</li>
 <li><b>ความเร็วรอบ:</b> จำนวนฟัน₁ × รอบ₁ = จำนวนฟัน₂ × รอบ₂ (เฟืองเล็กหมุนเร็วกว่า)</li>
 <li>เฟืองที่อยู่บนแกนเดียวกันหมุนด้วยรอบต่อนาทีเท่ากัน</li>
 <li><b>ทอร์ก:</b> เฟืองใหญ่หมุนช้าแต่ได้แรงบิดมาก (เกียร์ต่ำของรถ)</li>
 <li><b>ลิ่ม สกรู พื้นเอียง:</b> ยิ่งลาดน้อย (ยาว) ยิ่งผ่อนแรง</li></ul>
 <p class="tip"><b>เทคนิคดูทิศ:</b> วาดลูกศรบนเฟืองแรกแล้วไล่ทีละตัว ตรงจุดสัมผัส ฟันของทั้งสองเฟืองต้องเคลื่อนที่ไปทางเดียวกัน</p>`]
 ],
 pass:7,
 ex:[
 ["คานยาว 2 m จุดหมุนอยู่กึ่งกลาง ปลายซ้ายแขวน 30 N ปลายขวาต้องแขวนเท่าไรจึงสมดุล","30 N (ระยะเท่ากัน)"],
 ["คานมีจุดหมุนห่างปลายซ้าย 0.5 m และห่างปลายขวา 1.5 m ปลายซ้ายมีวัตถุ 60 N ต้องออกแรงที่ปลายขวาเท่าไร","60 × 0.5 = F × 1.5 ได้ F = 20 N"],
 ["ใช้รอกเดี่ยวตายตัวยกของ 200 N ต้องออกแรงอย่างน้อยเท่าไร","200 N (ไม่ผ่อนแรง เปลี่ยนแค่ทิศ)"],
 ["ใช้รอกเดี่ยวเคลื่อนที่ยกของ 200 N ขึ้น 1 m ต้องออกแรงเท่าไร และดึงเชือกยาวเท่าไร","100 N · ดึงเชือก 2 m"],
 ["ระบบรอกมีเชือก 4 เส้นดึงรอกเคลื่อนที่ขึ้น ยกของ 800 N ต้องออกแรงเท่าไร","800/4 = 200 N"],
 ["เฟือง A 20 ฟันขบกับเฟือง B 40 ฟัน ถ้า A หมุนตามเข็ม 60 รอบ/นาที B หมุนอย่างไร","ทวนเข็ม · 20 × 60 = 40 × n ได้ 30 รอบ/นาที"],
 ["เฟือง 5 ตัวขบต่อกันเป็นแถว ตัวแรกหมุนตามเข็ม ตัวที่ 5 หมุนทิศใด","ตามเข็ม (ตัวคี่หมุนทิศเดียวกับตัวแรก)"],
 ["ล้อสองล้อต่อด้วยสายพานไขว้ ล้อแรกหมุนตามเข็ม ล้อที่สองหมุนทิศใด","ทวนเข็ม"],
 ["ดันกล่อง 500 N ขึ้นพื้นเอียงยาว 5 m สูง 1 m (ไม่มีแรงเสียดทาน) ต้องออกแรงขนานพื้นเอียงเท่าไร","งานเท่ากัน: F × 5 = 500 × 1 ได้ F = 100 N"],
 ["ทำไมกรรไกรตัดเหล็กจึงมีด้ามยาวแต่ใบมีดสั้น","ด้ามยาวทำให้แขนของแรงพยายามยาว ใบมีดสั้นทำให้แขนของแรงต้านสั้น จึงได้แรงตัดมาก (ผ่อนแรง)"]
 ]
},
tgat:{
 title:"เดือน 7 TGAT: Connectors บทสนทนา และตรรกะเงื่อนไข",
 intro:"Connectors เป็นตัวช่วยให้ทั้ง reading และ text completion ง่ายขึ้นมาก ส่วน TGAT2 เดือนนี้ฝึกโจทย์จัดตำแหน่งตามเงื่อนไข ซึ่งต้องจดเป็นระบบจึงจะเร็ว",
 lessons:[
 ["7.1","Connectors (คำเชื่อม)",`<div class="scroll"><table><thead><tr><th>ความหมาย</th><th>คำเชื่อม</th></tr></thead><tbody>
 <tr><td>เพิ่มเติม</td><td>moreover, furthermore, in addition, besides</td></tr>
 <tr><td>ขัดแย้ง</td><td>however, nevertheless, on the other hand, whereas, although, despite + นาม/V-ing</td></tr>
 <tr><td>เหตุ</td><td>because + ประโยค, because of / due to + นาม, since, as</td></tr>
 <tr><td>ผล</td><td>therefore, thus, consequently, as a result, so</td></tr>
 <tr><td>ตัวอย่าง</td><td>for example, for instance, such as</td></tr>
 <tr><td>เงื่อนไข</td><td>unless (= if not), provided that, as long as</td></tr></tbody></table></div>
 <p class="tip" style="margin-top:12px"><b>เช็กไวยากรณ์:</b> although ตามด้วยประโยค แต่ despite / in spite of ตามด้วยคำนามหรือ V-ing · however ต้องมีจุดหรือ ; ข้างหน้าและ , ข้างหลัง</p>`],
 ["7.2","บทสนทนา (Conversation)",`<ul><li>อ่านประโยค <b>หลัง</b> ช่องว่างด้วยเสมอ คำตอบต้องเข้ากับทั้งก่อนและหลัง</li>
 <li>ระดับภาษา: กับลูกค้า อาจารย์ ใช้ Could you / Would you mind V-ing · กับเพื่อนใช้ภาษาธรรมดาได้</li>
 <li>สำนวนที่ออกบ่อย: <i>Would you mind…? – Not at all.</i> (ไม่รังเกียจ = ยินดี) · <i>Thanks a lot. – Don't mention it. / You're welcome.</i> · <i>I'm afraid I can't…</i> (ปฏิเสธสุภาพ) · <i>Sounds good to me.</i> (ตกลง)</li>
 <li>ระวังกับดัก: ตัวเลือกที่ใช้คำซ้ำจากประโยคก่อนหน้า มักไม่ใช่คำตอบ</li></ul>`],
 ["7.3","ตรรกะเงื่อนไข (TGAT2)",`<ol class="steps"><li>วาดช่องตามโจทย์ (เช่น 5 ที่นั่งเรียงกัน) ก่อนอ่านเงื่อนไข</li>
 <li>ใส่เงื่อนไขที่ “ตายตัว” ก่อน เช่น A นั่งริมซ้าย</li>
 <li>ต่อด้วยเงื่อนไขที่ผูกเป็นคู่ เช่น B ติดกับ C (เขียนเป็นบล็อก BC/CB)</li>
 <li>เงื่อนไขปฏิเสธ (D ไม่นั่งติด E) ใช้ตัดกรณีทีหลัง</li>
 <li>ถ้ายังมีหลายกรณี เขียนแยกเป็นแถวๆ แล้วดูว่าคำถามถามสิ่งที่ “ต้องจริง” หรือ “อาจจริง”</li></ol>
 <p class="tip"><b>ตรรกะ if-then:</b> “ถ้า P แล้ว Q” เท่ากับ “ถ้าไม่ Q แล้วไม่ P” แต่ไม่ได้แปลว่า “ถ้า Q แล้ว P” (เหมือน p → q ในบทตรรกศาสตร์เดือน 1)</p>`]
 ],
 pass:9,
 ex:[
 ["She was tired. ___, she finished her homework. (However / Therefore / Because)","However"],
 ["___ the heavy rain, the match continued. (Although / Despite / Because)","Despite (ตามด้วยคำนาม)"],
 ["He studied hard; ___, he passed the exam. (as a result / whereas / unless)","as a result"],
 ["You won't pass ___ you practise every day. (unless / although / since)","unless (= if you don't)"],
 ["Many fruits, ___ mangoes and durians, grow well in Thailand. (such as / however / therefore)","such as"],
 ["A: Would you mind closing the window?  B: ___  (ก) Yes, I would. Here you are. (ข) Not at all. (ค) No, thanks.","(ข) Not at all. ยินดีทำให้"],
 ["A: Thank you so much for your help.  B: ___  (ก) Don't mention it. (ข) Yes, please. (ค) Never mind.","(ก)"],
 ["A: Shall we meet at 5?  B: ___ I have a class until 6.  (ก) Sounds good. (ข) I'm afraid I can't. (ค) Me too.","(ข) ประโยคหลังบอกเหตุผลที่มาไม่ได้"],
 ["5 คน A B C D E นั่งเรียงแถว A นั่งริมซ้าย · B นั่งติดกับ C · D นั่งริมขวา · E ไม่นั่งติด A  ใครนั่งตำแหน่งที่ 2","ตำแหน่ง 2 ไม่ใช่ E และ B, C ต้องติดกัน เหลือตำแหน่ง 2, 3, 4 ให้ B, C, E โดย E ต้องอยู่ 3 หรือ 4 และ BC ติดกัน → E อยู่ 4, BC อยู่ 2–3 ดังนั้นตำแหน่ง 2 คือ B หรือ C (ไม่แน่นอน)"],
 ["จากข้อ 9 ใครนั่งตำแหน่งที่ 4 แน่นอน","E"],
 ["“ถ้าฝนตก ถนนจะเปียก” ถนนไม่เปียก สรุปได้ว่าอย่างไร","ฝนไม่ตก (contrapositive)"],
 ["“ถ้าฝนตก ถนนจะเปียก” ถนนเปียก สรุปได้ว่าฝนตกหรือไม่","สรุปไม่ได้ ถนนอาจเปียกจากสาเหตุอื่น"]
 ]
}
};
MC[7] = [["math","อ่านบท 7.1–7.2 และจำสมการมาตรฐานภาคตัดกรวยครบ 4 แบบ"],["math","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"],
 ["python","เขียนแบบฝึก 7 ข้อให้รันได้จริง"],["python","มินิโปรเจกต์ระบบห้องสมุดเสร็จ"],
 ["tpat3","ทำแบบฝึก 10 ข้อ ถูกอย่างน้อย 7 ข้อ"],
 ["tgat","ทำตารางคำเชื่อม 6 กลุ่มติดผนังและท่องให้ได้"],["tgat","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"]];
Object.assign(MV, {
 "math7-0":[["จำนวนเชิงซ้อน ม.5 ปูพื้นฐาน (SmartMathPro)","Y9enkjaCVl4"],["จำนวนเชิงซ้อน สรุปทุกสิ่งที่ต้องรู้","JwyZmC9oZ20"],["[TUENONG] จำนวนเชิงซ้อน (เพลย์ลิสต์)","list=PLChxDsTTTsVQl0e4-OzybPX3aHCPX62Q0"]],
 "math7-1":[["[TUENONG] เรขาคณิตวิเคราะห์ ภาคตัดกรวย (เพลย์ลิสต์)","list=PLChxDsTTTsVRMTvuGGn8-eDI1yB7owwTZ"],["BoatMath ภาคตัดกรวย 01 วงกลม","fYhSxokKGaE"],["ภาคตัดกรวย EP.3/8 พาราโบลา","AeCRf6CLLWk"],["ภาคตัดกรวย EP.7/8 ไฮเพอร์โบลา","cwbtSwdRRQY"]],
 "python7-0":[["สอนไพธอน Python OOP: แนวคิดการเขียนโปรแกรมเชิงวัตถุ","4bVBSluxJNI"]],
 "python7-1":[["สอนการเขียนโปรแกรมเชิงวัตถุด้วย Python (เพลย์ลิสต์)","list=PLoTScYm9O0GEIZzlTKPUiOqkewkWmwadW"]],
 "tpat37-0":[["แนวข้อสอบ TPAT3 เรื่องรอก","qHwvE9o-NOs"],["TPAT3 ความถนัดด้านเชิงกล ตะลุยโจทย์ EP.1 (พี่ฟาร์ม)","rf-LAYPvdF8"]],
 "tpat37-1":[["I know PHYSICS SPECIAL TPAT3 ความถนัดด้านเชิงกลและฟิสิกส์","sy7K7pzRyag"],["ติวฟรี TPAT3 ความถนัดวิศวะ (เพลย์ลิสต์)","list=PLoOyp5APa0USZ4f2axR19VpSEHC8_RvtH"]],
 "tgat7-2":[["ติว TGAT2 วิเคราะห์เงื่อนไข EP.2","y1DwP_fFpvI"],["ติว TGAT2 โจทย์ปัญหา (พี่หมอแม็ค)","MYb2yWF6Ah8"]]
});
