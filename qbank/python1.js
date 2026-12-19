/* คลังโจทย์ Python ชุด 1 (เดือน 1–4) แต่งโดย Claude */
{
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const O = (m, lv, s, o, note = "") => { (globalThis.QO = globalThis.QO || []).push([s, o]);
  return [m, lv, code(s) + "ผลลัพธ์ที่พิมพ์ออกมาคืออะไร", `<pre><code>${esc(o)}</code></pre>${note}`]; };
const W = (m, lv, q, s) => [m, lv, q, code(s)];
QB.python.push(
O(1,1,`x = 7
y = 2
print(x + y, x * y)`,`9 14`),
O(1,1,`print(7 / 2, 7 // 2, 7 % 2)`,`3.5 3 1`),
O(1,1,`print(2 ** 5)`,`32`),
O(1,1,`name = "Ton"
print("Hi " + name + "!")`,`Hi Ton!`),
O(1,2,`print("5" + "3", int("5") + int("3"))`,`53 8`,`<p>สตริงต่อกัน แต่ int บวกกันเป็นตัวเลข</p>`),
O(1,2,`a = 10
a += 5
a *= 2
print(a)`,`30`),
O(1,2,`x = 15
if x > 10:
    print("big")
elif x > 5:
    print("mid")
else:
    print("small")`,`big`,`<p>เงื่อนไขแรกที่จริงทำงานแล้วข้ามที่เหลือ</p>`),
O(1,2,`x = 8
print(x > 5 and x < 10, x < 5 or x == 8, not x == 8)`,`True True False`),
O(1,2,`print(round(3.14159, 2), abs(-4))`,`3.14 4`),
O(1,3,`print(-7 // 2, -7 % 2)`,`-4 1`,`<p>// ปัดลงเสมอ (ไปทางลบ) และ a = (a // b) * b + a % b</p>`),
O(1,3,`x = 5
y = x
x = 10
print(y)`,`5`),
O(1,2,`price = 100
print(f"ราคา {price * 1.07:.2f} บาท")`,`ราคา 107.00 บาท`),
W(1,1,"รับชื่อแล้วพิมพ์ “สวัสดี ชื่อ”",`name = input()
print("สวัสดี", name)`),
W(1,1,"รับเลขจำนวนเต็ม 2 ตัว (บรรทัดละตัว) แล้วพิมพ์ผลบวก",`a = int(input())
b = int(input())
print(a + b)`),
W(1,1,"รับเลข 1 ตัว ถ้าเป็นเลขคู่พิมพ์ even ถ้าไม่ใช่พิมพ์ odd",`n = int(input())
print("even" if n % 2 == 0 else "odd")`),
W(1,2,"รับคะแนน 0–100 แล้วตัดเกรด: ≥80 A, ≥70 B, ≥60 C, ≥50 D, นอกนั้น F",`s = int(input())
if s >= 80: print("A")
elif s >= 70: print("B")
elif s >= 60: print("C")
elif s >= 50: print("D")
else: print("F")`),
W(1,2,"รับเลข 3 ตัวในบรรทัดเดียว พิมพ์ค่ามากที่สุด (ไม่ใช้ max)",`a, b, c = map(int, input().split())
m = a
if b > m: m = b
if c > m: m = c
print(m)`),
W(1,2,"รับปี ค.ศ. บอกว่าเป็นปีอธิกสุรทิน (leap) หรือไม่",`y = int(input())
leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0
print("leap" if leap else "not leap")`),
W(1,2,"รับน้ำหนัก (kg) และส่วนสูง (cm) คำนวณ BMI ทศนิยม 1 ตำแหน่ง",`w = float(input())
h = float(input()) / 100
print(f"{w / h**2:.1f}")`),
W(1,3,"รับสัมประสิทธิ์ a, b, c ของ ax² + bx + c = 0 บอกจำนวนรากจริง (0, 1 หรือ 2)",`a, b, c = map(float, input().split())
d = b*b - 4*a*c
print(2 if d > 0 else 1 if d == 0 else 0)`),
W(1,3,"รับเวลาเป็นวินาที แปลงเป็น ชั่วโมง:นาที:วินาที เช่น 3725 → 1:02:05",`t = int(input())
h, t = divmod(t, 3600)
m, s = divmod(t, 60)
print(f"{h}:{m:02d}:{s:02d}")`),
W(1,3,"รับพิกัด x y (ไม่เป็น 0) บอกว่าอยู่จตุภาคที่เท่าไร",`x, y = map(int, input().split())
if x > 0 and y > 0: print(1)
elif x < 0 and y > 0: print(2)
elif x < 0 and y < 0: print(3)
else: print(4)`),
O(2,1,`for i in range(3):
    print(i)`,`0
1
2`),
O(2,1,`print(list(range(2, 10, 3)))`,`[2, 5, 8]`),
O(2,1,`total = 0
for i in range(1, 6):
    total += i
print(total)`,`15`),
O(2,2,`for i in range(10, 0, -3):
    print(i, end=" ")`,`10 7 4 1 `),
O(2,2,`n = 0
while n < 20:
    n += 7
print(n)`,`21`),
O(2,2,`for i in range(1, 10):
    if i == 5:
        break
    print(i, end="")`,`1234`),
O(2,2,`for i in range(6):
    if i % 2 == 0:
        continue
    print(i, end="")`,`135`),
O(2,2,`count = 0
for i in range(3):
    for j in range(4):
        count += 1
print(count)`,`12`),
O(2,3,`for i in range(1, 4):
    print("*" * i)`,`*
**
***`),
O(2,3,`x = 100
steps = 0
while x > 1:
    x //= 2
    steps += 1
print(steps)`,`6`,`<p>100 → 50 → 25 → 12 → 6 → 3 → 1</p>`),
O(2,3,`s = 0
for i in range(1, 11):
    if i % 3 == 0 or i % 5 == 0:
        s += i
print(s)`,`33`,`<p>3 + 5 + 6 + 9 + 10 = 33</p>`),
W(2,1,"พิมพ์เลข 1 ถึง n บรรทัดละตัว",`n = int(input())
for i in range(1, n + 1):
    print(i)`),
W(2,1,"พิมพ์สูตรคูณแม่ n (n × 1 ถึง n × 12)",`n = int(input())
for i in range(1, 13):
    print(f"{n} x {i} = {n * i}")`),
W(2,2,"รับ n แล้วหา n! (แฟกทอเรียล)",`n = int(input())
f = 1
for i in range(2, n + 1):
    f *= i
print(f)`),
W(2,2,"รับเลขไปเรื่อยๆ จนกว่าจะเจอ 0 แล้วพิมพ์ผลรวม",`s = 0
while True:
    x = int(input())
    if x == 0:
        break
    s += x
print(s)`),
W(2,2,"รับ n บอกว่าเป็นจำนวนเฉพาะหรือไม่",`n = int(input())
prime = n >= 2
i = 2
while i * i <= n:
    if n % i == 0:
        prime = False
        break
    i += 1
print("prime" if prime else "not prime")`),
W(2,2,"หาผลรวมของเลขโดดของจำนวนเต็มบวก n เช่น 1234 → 10 (ใช้ % และ //)",`n = int(input())
s = 0
while n > 0:
    s += n % 10
    n //= 10
print(s)`),
W(2,3,"พิมพ์ลำดับฟีโบนัชชี n พจน์แรก (1 1 2 3 5 …)",`n = int(input())
a, b = 1, 1
for _ in range(n):
    print(a, end=" ")
    a, b = b, a + b`),
W(2,3,"หา ห.ร.ม. ของ a และ b ด้วยขั้นตอนวิธีของยุคลิด",`a, b = map(int, input().split())
while b:
    a, b = b, a % b
print(a)`),
W(2,3,"พิมพ์รูปสามเหลี่ยมตัวเลขสูง n แถว แถวที่ i มีเลข 1 ถึง i",`n = int(input())
for i in range(1, n + 1):
    print(" ".join(str(j) for j in range(1, i + 1)))`),
W(2,3,"เกมทายเลข: สุ่มเลข 1–100 ให้ผู้ใช้ทายจนถูก บอก “มากไป/น้อยไป” และนับจำนวนครั้ง",`import random
ans = random.randint(1, 100)
tries = 0
while True:
    g = int(input("ทาย: "))
    tries += 1
    if g > ans: print("มากไป")
    elif g < ans: print("น้อยไป")
    else:
        print("ถูก ใช้", tries, "ครั้ง")
        break`),
O(3,1,`a = [3, 1, 4, 1, 5]
print(len(a), a[0], a[-1])`,`5 3 5`),
O(3,1,`a = [10, 20, 30, 40, 50]
print(a[1:4])`,`[20, 30, 40]`),
O(3,1,`s = "python"
print(s[0], s[-1], s[2:4])`,`p n th`),
O(3,1,`s = "Hello"
print(s.upper(), s.lower(), len(s))`,`HELLO hello 5`),
O(3,2,`a = [5, 2, 8]
a.append(1)
a.sort()
print(a)`,`[1, 2, 5, 8]`),
O(3,2,`a = [1, 2, 3, 4, 5]
print(a[::-1], a[::2])`,`[5, 4, 3, 2, 1] [1, 3, 5]`),
O(3,2,`words = "I love CEDT".split()
print(words, len(words))`,`['I', 'love', 'CEDT'] 3`),
O(3,2,`print("-".join(["a", "b", "c"]))`,`a-b-c`),
O(3,2,`a = [x * x for x in range(5)]
print(a)`,`[0, 1, 4, 9, 16]`),
O(3,2,`a = [x for x in range(10) if x % 3 == 0]
print(a)`,`[0, 3, 6, 9]`),
O(3,3,`a = [1, 2, 3]
b = a
b.append(4)
print(a)`,`[1, 2, 3, 4]`,`<p>b = a ไม่ได้คัดลอก ทั้งสองชี้ list เดียวกัน ใช้ a[:] หรือ a.copy() ถ้าต้องการสำเนา</p>`),
O(3,3,`s = "banana"
print(s.count("a"), s.find("n"), s.replace("a", "o"))`,`3 2 bonono`),
O(3,3,`a = [3, 1, 2]
b = sorted(a)
print(a, b)`,`[3, 1, 2] [1, 2, 3]`,`<p>sorted() คืน list ใหม่ ส่วน .sort() แก้ list เดิม</p>`),
O(3,3,`m = [[1, 2], [3, 4]]
print(m[1][0], len(m))`,`3 2`),
W(3,1,"รับเลขหลายตัวในบรรทัดเดียว พิมพ์ผลรวมและค่าเฉลี่ย",`a = list(map(int, input().split()))
print(sum(a), sum(a) / len(a))`),
W(3,1,"รับคำ 1 คำ พิมพ์กลับหลัง",`print(input()[::-1])`),
W(3,2,"รับประโยค นับจำนวนสระ a e i o u (ไม่สนตัวพิมพ์เล็กใหญ่)",`s = input().lower()
print(sum(1 for ch in s if ch in "aeiou"))`),
W(3,2,"รับเลขหลายตัว พิมพ์ค่ามากสุดและตำแหน่งของมัน (เริ่มที่ 0)",`a = list(map(int, input().split()))
m = max(a)
print(m, a.index(m))`),
W(3,2,"รับเลขหลายตัว ลบตัวซ้ำออกโดยคงลำดับเดิม",`a = input().split()
out = []
for x in a:
    if x not in out:
        out.append(x)
print(" ".join(out))`),
W(3,2,"รับประโยค พิมพ์คำที่ยาวที่สุด",`words = input().split()
print(max(words, key=len))`),
W(3,3,"รับคำ 2 คำ ตรวจว่าเป็น anagram กันหรือไม่ (ตัวอักษรเหมือนกันต่างลำดับ)",`a, b = input().split()
print(sorted(a) == sorted(b))`),
W(3,3,"รับ list เลข แล้วหมุนไปทางขวา k ตำแหน่ง เช่น [1,2,3,4,5], k=2 → [4,5,1,2,3]",`a = list(map(int, input().split()))
k = int(input()) % len(a)
print(a[-k:] + a[:-k])`),
W(3,3,"รับข้อความ เข้ารหัสแบบซีซาร์ เลื่อนตัวอักษรภาษาอังกฤษตัวเล็กไป 3 ตำแหน่ง (z → c)",`s = input()
out = ""
for ch in s:
    if "a" <= ch <= "z":
        out += chr((ord(ch) - 97 + 3) % 26 + 97)
    else:
        out += ch
print(out)`),
W(3,3,"รับเมทริกซ์ 3 × 3 (3 บรรทัด) แล้วพิมพ์ทรานสโพส",`m = [list(map(int, input().split())) for _ in range(3)]
for j in range(3):
    print(*[m[i][j] for i in range(3)])`),
O(4,1,`def add(a, b):
    return a + b
print(add(3, 4))`,`7`),
O(4,1,`def greet(name="เพื่อน"):
    return "สวัสดี " + name
print(greet())`,`สวัสดี เพื่อน`),
O(4,2,`def f(x):
    x = x * 2
    return x
a = 5
f(a)
print(a)`,`5`,`<p>ฟังก์ชันคืนค่าแต่ไม่ได้นำไปเก็บ และ a ข้างนอกไม่เปลี่ยน</p>`),
O(4,2,`def f():
    print("in f")
r = f()
print(r)`,`in f
None`,`<p>ฟังก์ชันที่ไม่มี return คืน None</p>`),
O(4,2,`def stats(a):
    return min(a), max(a)
lo, hi = stats([4, 9, 1])
print(lo, hi)`,`1 9`),
O(4,2,`x = 10
def show():
    x = 20
    print(x)
show()
print(x)`,`20
10`,`<p>x ในฟังก์ชันเป็นตัวแปรเฉพาะที่ ไม่กระทบ x ข้างนอก</p>`),
O(4,3,`def add_item(item, lst=[]):
    lst.append(item)
    return lst
print(add_item(1))
print(add_item(2))`,`[1]
[1, 2]`,`<p>ค่าเริ่มต้นที่เป็น list ถูกสร้างครั้งเดียวแล้วใช้ซ้ำ ควรใช้ lst=None แทน</p>`),
O(4,3,`def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)
print(fact(5))`,`120`),
O(4,3,`def change(a):
    a.append(99)
nums = [1, 2]
change(nums)
print(nums)`,`[1, 2, 99]`,`<p>list ถูกส่งเป็นวัตถุเดียวกัน แก้ในฟังก์ชันจึงเห็นผลข้างนอก</p>`),
O(4,3,`f = lambda x: x ** 2 + 1
print(list(map(f, [1, 2, 3])))`,`[2, 5, 10]`),
W(4,1,"เขียนฟังก์ชัน area_circle(r) คืนพื้นที่วงกลม",`import math
def area_circle(r):
    return math.pi * r ** 2`),
W(4,1,"เขียนฟังก์ชัน is_even(n) คืน True ถ้า n เป็นเลขคู่",`def is_even(n):
    return n % 2 == 0`),
W(4,2,"เขียนฟังก์ชัน is_prime(n) คืน True/False",`def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`),
W(4,2,"เขียนฟังก์ชัน c_to_f(c) แปลงเซลเซียสเป็นฟาเรนไฮต์ และทดสอบด้วย assert",`def c_to_f(c):
    return c * 9 / 5 + 32

assert c_to_f(0) == 32
assert c_to_f(100) == 212`),
W(4,2,"เขียนฟังก์ชัน count_char(s, ch) นับว่าตัวอักษร ch อยู่ใน s กี่ครั้ง โดยไม่ใช้ .count",`def count_char(s, ch):
    c = 0
    for x in s:
        if x == ch:
            c += 1
    return c`),
W(4,2,"เขียนฟังก์ชัน gpa(grades, credits) คืนเกรดเฉลี่ยถ่วงน้ำหนัก",`def gpa(grades, credits):
    return sum(g * c for g, c in zip(grades, credits)) / sum(credits)

print(gpa([4, 3, 2], [3, 3, 1]))`),
W(4,3,"เขียนฟังก์ชันเรียกตัวเอง power(a, n) หา aⁿ โดยไม่ใช้ **",`def power(a, n):
    if n == 0:
        return 1
    return a * power(a, n - 1)`),
W(4,3,"เขียนฟังก์ชัน is_palindrome(s) ที่ไม่สนช่องว่างและตัวพิมพ์เล็กใหญ่ เช่น “Never odd or even” → True",`def is_palindrome(s):
    t = "".join(s.lower().split())
    return t == t[::-1]`),
W(4,3,"เขียนฟังก์ชัน binary(n) แปลงเลขฐานสิบเป็นสตริงฐานสอง โดยไม่ใช้ bin()",`def binary(n):
    if n == 0:
        return "0"
    out = ""
    while n > 0:
        out = str(n % 2) + out
        n //= 2
    return out`),
W(4,3,"เขียนฟังก์ชัน hanoi(n, a, b, c) พิมพ์วิธีย้ายจาน n ใบจากเสา a ไป c (หอคอยฮานอย)",`def hanoi(n, a, b, c):
    if n == 0:
        return
    hanoi(n - 1, a, c, b)
    print(f"ย้ายจาน {n} จาก {a} ไป {c}")
    hanoi(n - 1, b, a, c)

hanoi(3, "A", "B", "C")   # ใช้ 2³ − 1 = 7 ครั้ง`)
);
}
