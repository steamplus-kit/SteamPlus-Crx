// ==UserScript==
// @name         KeyScanDumper
// @namespace    https://github.com/oXnMe
// @version      1.3.9
// @description  一键刮 Key + Steam 批量激活：Fanatical、Humble 与 DailyIndieGame 通用，扫描待刮条目、批量刮取、按订单汇总可复制清单
// @author       oXnMe
// @license      MIT
// @match        https://www.fanatical.com/*
// @match        https://www.humblebundle.com/*
// @match        https://www.dailyindiegame.com/*
// @match        https://dailyindiegame.com/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAbjklEQVR42qVbCZRcVZn+/nvfq6Wru9OdTrqzEJYIAcIawiaLMR7EcJB9ZEQggzoS0RERdUbmMCPHjdE5IOo4jnrUEVDCIkIQCEEIW0KAMQlZgAQImRCSdDq9V1d1ve3Oueu71YBynOaErqp+9d77/vX7l0d4jz+t0w6eyiPMEyxYBOB8AAcSiIgAIgZBAgT1Bvo/Bgiu3zMAgoEE0yeTXwLAmD5eHkDg+p/6G5nDvHMRV9eRxzN3PKnPQSQYYTvA7gMLlyNh61577Vd97wUX/aUD2jrnnEYMnwHoTADTFBohNAZzgw4TkblppgDD3LD6TL4XOTB174w5wIRAiiR/b4+Rn6nPpfC0gORrBp4LTwlEfh6Y19hDoBUZp59v3fzLZ/4qAUzqPvh9IqNvQdDHAMYBAf1Pa42Z3+5EzGrfalpqnpsrSAFQkwAkeBjrkdqEA2nAw/xNmM8tUHUNq337GZS1kW8lLIAQIiWwuwOO6zdt+tnr71kAbV0Hn0dEPwHYdKntpi+oqzF3k1b9UgAKpDVjoyn9mQVPWmmcmYuTumn9HTbB9Jm+DshYin7P1PHkLAHGRbT2zbWMYOXxnBUgBNtNYFe99NIP75+Ilb8N/ORDPgnG/psE69AaRzNQpyFqAq+1bG5U4TOmC0/zUkgGvP5qYPzegrfAtJDlfwq8sSYH3mqfGSF74MmBz4XIWNDGiF3QM+XEt/b2Pbf+XS2gbcrB50LQ3QQU3mYczr8teGHAGnBCA4a5YaVVcxtOs1bz6u1E8MjBm3MpNzGuIQUgranZAmVADMw54KwOxrL0+bW7KOERi4jwsQ0bbl72NgFM6pkzWyS0SgU6vIPZE3MBr0nzgpym5XvhaV5rwBg7pyYXkgJgYHmMeBfwjOkMoMAKcj6uzZ6r38LGEisUdd7QC45Mq4GHEtoeIdJTN278/jaYO1E/IsaNIJrmAt0Ef6QJdqMju2cRTeD1hW34cOBhtKe0z2zqyC1L+BHfi/zCBl37HeYifp4prNFbgTH4d64tCOBUnMZY4cYmC2jrPvRUSsWTzTHBy+nkGYuL3FZIzMSAZvDuWKlB4UV+xQ04nEi8+MFMtHdm734bv2b2/NyZPRHLXzvwMl5YYej4oazFpGZiPBWCFqxf/81V6puUiiWkchZy7SvCMTHgwQUlF32tn4K/M3iXIrXZkw/eCljkWocNfF7aA2POBbVbSesS+jjG8sDnwLPcVRhz8UAYAXMqcEZ8ibqLtrY5U6iATQD1+HmePJLTBF6YvwuteWFzNZj5uvkuo2YNieZor2VjCJITpNGWIz/kUqokPlkGpKlA5+RJ6tiRkRpCzsEU3whyK7Su5TIHd9YqhSM5QkbUy9ByZMBCMU+A97hg5dII3iXPe+AN6ZEnFZkFj2bw8MEjp8DQ9NhFdBlP+LuDT+IMPdO68A9f/BuceNJRGG/EWLZsFZbe+ijSjE1gjNrnmbQ4IYMkOQ4hLSFTr4OeFI15vFiZ+gUiOlmnNfqz4N1FbIR2Zu9r3vNNJflACa3RiCEygTAITRZl+fXImLK6aR+8PkcaA909nfjBf1yDsz48H2GpjPaOCuYdfyhGqg1sWLsNYRCYGkGnQGY4hjBBnBkXsRYmrYBB9PNSS9dPAHSS7+/kRXqneeuP5AUiy9dzsycHPjAsDygUQlx99eU46H0HYPPmV/P8THmQYk3glQqVBqXmp0ydhB/9+Es4Yf4h6B+NEWUZMplihEAChlVPbIAivUwrQILTxZOhzWTeS2UYAmWyRw8ToIN8Hp4TPAPWB085ePlaubywFR2c++RRmiFNMxx40P740rVX4NLFH0OlUtHmbs/HAn1jIg++VvNJIsF34JYfXq3AD4zGyKSlGndNUyBOgSA0NQflAQ+OLer4oIonRnms0TziIEZ+UeODJ8/s/fRkqzADXh4rIzLnHGkiTKS3xYsGxTnDWD1GFCXqOFfkUpDncHe8MfsEmNTRiptv+QJOOelwAz6/SRICI9VxbN64DdWRqrIgTa29YKhea8uCLb1BrvQ26bIp1ucRVFBTSeu4tUtd+uMoiXHWWQvx4AO/wHnnfxSN8chjYJbdQactkVuMzs1ernelrfZ5Cf77P7gap71/LvqriQEPl+/7h2p47ImNePh3K1XBY30+zwSBcSMLnmkmaVzCFmGBuh/h+bwEnFFOUjzwlpRYYiNzmcgy7Ddrfxw2dw6++Z0vg3GOe+56EOVyaQK/hzZeZZaBo7e2qhTq1qTmCW3tJfz7TZ/DB087Ev3VGJll5kK6nYAQGYrFEEk0jpHhcRR4xWg7F6KtMJWF2urS/5vBx1sqPTfYm9T52nB1l8s9dmeAkCMY0rwDbNzwMloqXTjuuLk4/QMnoHfPADZt2oIgDCAyQk/PVFx08SL0D1bxh2WPIY4ybbKWcxiyIs2+tbWMm275As5YeIwGn8HVCxq8kiQKAccRRxyI9s5OrHv+DWWtUvjURIYIgjEv6AZOMOr6UgDlytQbXOfGmL2K5oyM/3CPzJAH3hgjCxDFEZ59dg0mtU/BscfOxYKFJ2L37n145eVt4IyjUAiw8IwPYNebe/HQgytlfQ4+Ia6IjKFcLuC7N12Fj5xxnAKfZrriFOq+DHhrDJluwR02dz+0dbVh7XPbkGXMZZc8jdoA78UGznTGkPfR0mosQNg2FukKzOZ4GyOESXHcC1aGfQU8RJKkWL16Dbomd+OoYw7Dqacej/95biN279qLsbE6nluzHisfewYjQzVwXvD6exxZSiiVQnzvps/j7I8cjwGjeVXpad9BlgnjKKRSIBkhyJ/DDt8PLW0t2LD2f/V9SteknByBBU0cxnaaVMOk3DrtBttkyImMbUWRY2nKQvhEkkOuYuM8RBonWLV6DdoqnSiXKnjiidXo6xtAEJbQ17sPoyN1FAolbaakqZRIGYqlAr71b1fi3LNPUuBTE/GEAakUb/qQI2MNbHmjD+VyEcViYAQlMG1mB9b/aTv6esfAg9DUDDYzMBfTbFGk3EC+7uo5VrguRVPAy1tZ5Bc2TeBzjmBTZxLHKu21traiWq0jDMoasF/Lm3NI8iJzuAR/0XmnYKCaIMm0dqVylYZtgIbA6FgDq17YijtvfxiXXH4WTj/1SIScYbg6judf2IJf3rIctWoAFoR5SW0DHjfBzyrWWEKgA55w4Bmsb5rsAOQNTNu6lmYIYLweu1hAjJrK4dHRGsKglFd45DFMqfmMVJD8xrc/jQsdeKN5o3FZjWY28BEQC+DFtVuxfvUm9O8ZBA8W46gjD8Tada/hFz+6D6NDQLHU4UX7CT3FLK8zFDWWp+2adpxQhY2w5IS5lIO3aV6bk/TBKV2duODCD6PSWjHBSX9/rNbAHx54Ev37hsFZkLuJocwq/WVMEaKvf+NTuOTiBRiopkrz8KJ8I0qwb3AMXZ0VFENdCcobly7ww5vvw/L7VqNnZgeOmDcbWza+gcG9Mcotk0Gs5GmfObNHxl1NoJWli7mAjCSY3+l1Tcy80WAZllR51Iix8EOn4Bv/+lk0MuOrIv89Vk1xx2+XgRcLeYvbFClS8/Ka13/9Cnz84gUYlOCN0wuh/V0G1Nd39GPZA6vwkTNPwJGH7qe4jMwKk1pL+OJXLkISEZ55fAOeWbFZxRUNvjjBRU2qFfnQxcU0I4TAmYmlg5nRPPdbYrypTyCLm6eeeg7f/u7tKLdUkKqorCNsbayO1atfUFWfE6g5h8i0kK/7l8W49JKFGKomiFIT0Q1TjNMUr+8cwNLfrMAj9z6OrS++imv/eTEOfV+POk+cCgRcYPZh0/Hc068iLHQ6ZqdjDfeoOM8bZa4pY2KQVW73jJNErnXhiElzwGPNAY/pYBdFDa8dpWtweUyx0IIwbMmJjvxuxlQSu+76xfjk352J4bEUUZI58PInTlK88dYQbv/1Q3jsgVUoF9sxXh/D3Hmzcc3XLsXsA7rRiGK8sG4bbv3xcvT3JuBByWUi2/DI6xUvlds2HpljjHVQ94yThWsCT+zkgDcPOlyw8ypBUPPkxrCwvLdHyqokxq9edxk+8+mzMDKWoqEinjZ5q3kJ/je3PozHH1iFUrFDgZM3Vx8bwpyjZmHxknNRrdZw+389hL07a2hpnQKiMI/2ZPydrNnbPoC1YrgWO7PW0D39ZPGO4FXzsnlc1dQzEOTMzrbK8maJFagOeJLEfPmfPoElV56twEdx7vPybHGaYfvuIdxx23KsuPcplEsd4IUWNwvIshRRo4qWtgBZmiKuByiVO8F4yWiZ5wWYJXHCez8hLjCLlbiKbF4Pz5i5kZ5LhxPAq7+Tzhyy3s9M7lbkgjNVH8goL31e1vTXfvUSDV76fJzl3gat+e27R7D09hV49PdPomTBu7pe+m+IUrmAuD6urlEqt4CxkjNxZltvhr7L+7MNXQHe1C4jf6AqeUBObc2YwGhet6At3/eEoxoRQkXkjs42zJo1HTNm9KC1tYTx8Ri7du3Drp19GOivKUu85isX47NXnaPAN4zmFYkggSjNsGPPCO787SN45N6VyuyDQsW1rSCY1/bmOquYwgbW+lwXyyM+bMLc0JsqNwlAp8Fm8PkElnLwJofLxmccpzjk0APx8UvOwocWnoBp06aq0lR+PUmBWq2B3t4BrHx8LQohw6c+eRaqtQTjcWbqOW1R0jJ29ErwK/DI7yT4dq15SZKi1FBf4TScQZfRLAz0sNrcn0hsBhEGnK4XFI0JtXu6noCxasY8154263RhuTLgj6ChrcAII0sEgiDA5z7/cfz9p89H56QK6rFAFGkSk+UddXDGwAOOYgBUx2JEiXA+L39k3n9z7wjuuuOPeOiuP6IYtiMotOripFREcd4RCCa1aSbqRuocWRQj2rQdNNzQYAqE7tOnotJVQJIKkwWkkDNkUYbhP8WIezkoMMWPsQxmW2WSB7hGAvyhR/MwVCQCrZUW3Pi9L+H8j56GWiNF/0iENF+PMLoVyDJSACnOUJPEJtNljTDVTZpleLN3BPfctVKBLyjwFW3CicDkC8/AKRecjMG6QJQJSK+JZfNTZKimGYY3zED066eBeorZl+2PhZcepuJKI0sQiQSJiCH/a2Tj2H3CAHbenEHUPMv2fiMnQnDMqCnoqVYWU6ToWzdercAPj0WKvMA1SaxmhWJ5lszrSi7/m9N83yjuvecJPLh0BQphmwGvlZAVCO2HzMJbgzF2VlMTLGwLKgMPUvCuFmRtISiK0T23XVWPb441EFAKQTEg1UIxGCXgXQKsK0ZWK+gy3o8F1sWJ0DwF8qpCCVLS3sVXnIcLz1ugwMcGvO3NChPO/fd5GZuDl5/u3DuC39/zJP6w9BGEYStCFfACj3NoMlRLpEvp1rf8LSgF4wmISYdvaMEQ0EgS1BNZkKXIoMEDMYR8TXIOkSITab6C47fK4KpBvyvcPK+TBcj+B0zDlVdehHqUOs3r79jChdzyjG5+oql749p5IIQhx+Z1W0CijLDQqnuDXqdZ3oa8RGJ6/jIIgqXgLFUgGUmnS1x7PhEpZLuUlOYTmZ+UFRBi2ZAHk+CF3h1iXnMX7npCd4WbiI5tixFDHCc457yFmD6tE7XxTKdIz99hR+BCF/Cqfjeatx/bAkkeO2VyO85YdCp4UDZm7w8ttG9KTpHYDGDBq38JGI/1e2EXsTIk0OCZFIwCnoBTikB+13SQHFP1RvOWIwQgO83xlxM00yu3lLDggyciiqCCmy6khCuacq3npaD9TMcGGyChy20CjjrmIEya3IZaVZhuDbmbTKXZZ6oDoEAzA16ZP5czhQSBcjkjLMqQKfCp+qcEQYn6nv4M+UoNvLE7efsENgZAeJ1f1XeT87gp2H//GWjIvMwEBLO1L+WDUNPn0FoXLuILUyfI35lkjEYyEnzPjC5FpvwdQJgWlfxaIs09yEBBBh4m4GGMIIxRDjKEMG1iCpSwMkRKMJwlCGSQ5BkCJhBa/kJeS5+41zS1TBDMrbnkCxFMAZo8uR2VShmpCjra35XPk0CtHmFwpKGocEdbCZVSkFuE07qO466dTUyRpo7JbYDoaxqGqN9xjLGt2yA6imByaEcJhASmLEEGwwzje0dAYzFYFmLwlWEE01OETKj4wChTvSpOGaQDjPRGSIcq4Gpw6g9N8gFQAMEd8RFumCjr6kTV/XoGKLQJ6xIQg8M1rHrhVaxc/jQGB4cx/8SjccEFC9Dd2ZoHPal1j/zAjNDUFcJ8hC01qQsXObsrYOzhZxHt2AUqFVzB4NayZFB7fRBho0VVir1396O6fRhBO1PZQgc82zEmxC8XQdUyWMlMjdzoM+8NBPlgjExXiDsGPd6QxUuCQlhw/i2p8OYtb+E/v/cz7HmzF0FQwItrNiCNIixZcqFKkKnSvMhXDMkKkNT3o/HUlKM8L7zk/4MywpghfmYrkKUgHjgf1mV2iLDSgbDcql4X4i6MPjqsKkS7NKU6l8qqQhQqbShWWpuXJrzSXigLsLN/v0kgJz5hgH19Q+gfGMH0aVPVCEyeQjYx1qxaj75dg5jU0aP8N2408PQfX8Blly1Ca2tFBTMH3DZbjH9Uaw0MDoyqCs+ZpR1ZZwTW0oaWk+aCVYomjrhNPGSyh7B1CGxEV55BpYQZH5iEwiR/upmpc2UxobaBIxsI9eKFa+/DzDuZGvsEdufW0WC7lcEZ+vuGsO21HZg5o1uNrYTd7pAdW14EZ0VNigKuXhcLPA+EBNcIcd02IdC7dxh9u4dUKtRmafKz3ORIM7SeczxOuOBY1MZTRBkUBZZz4YZIMZYmqG7aAXHb6xDjAtMvqeD0TxyAhrSqLEEqEkWIYhGjJurY82IN/T8ugca9XUTkS5hmD4pNWHyyEV6Pu598cq1yA2HIjezDn/7B4zCle6pqi8sFhkYjwYcXnYiuya2mu0sq+lkXsJ5Qj2K8smkH6qOxGqSQ69CaYqUQoP3gHvQORXhlX4ztAw28OTSO3pEaRsZqQFwH62RI26AI0uTDSxgci/H6cA07q3XsGa1j3+g4hsfqiMdjhF0NUGddKcLNNhwLdK7O8skJeQtQgqNYbMHjK9bgla073B6AJB/HHT0bX7/xSpy64GgccfRBuPYfL8Jnrzobo/XE1QDKBLKcJMmUteOtIax5fCM4L6txtr2WtkKuqrhUUuFImBSXApSobMBZDMYaIBFBiEQdmyQxaqmkvqkK2pIlCooUDZZ8AEmCNIs1rzA4GfzCyAuC/jaobTEFAcdA/yhu+9X9+Nr1V6JSCo1JC5x4/CE4+YQ5CDhQCDmGxmKMR5kbpjjtm5HW8GgDTz26Hjvf2IeWSo+b3atgZNZjpPlKC0oNESLJ/EwdIFlgYN7bCbUUUSY0C2SyMSBpsCRClKrjVJhTAxaWj8S9fofQAtBBQZjFQmcexhpaym1Y+chzmHXgDFy6+ByUC6Fqg8eNJB+HjcW63w9vpmd8X4GvNvDEk5vx+APPo1icpAJgHpmDvH9HOp1Jdsd5rOmvocCKBnMNzqZtaSFWAKoeUJpPdSVImgrnD2PkC53+lklAjL8h94TsYMwHr3yEc4RhGb/95TIlxXMvOgOd7S0qSGbC8H/RDN5S6yhJMDBSx5rVL+Guny9HGhVQbKmYdbV8fG0XqxUDJYGM6UJGgueBBs9YpISiCyNLP1NT+UWGBseKBnMlgHw70G2hUR7ndMoUbwQQdD+x4BrdUuLe2no+R5MCSBKGW396L17bugMXXrIIs2fvh5ZSAYFKMflYQQpElqnVeoy3dg3gsYeex6oVa0GiohqeqhgRZHqOgdtHcLtB0qwNCGn6SgAsVjGgxDM0DDmSMURaQEqRthIyNYFyAaG4AEPzfiAZNqqeE+AFpFl0v3SBhwjsGtG0tc3dMqSq1AQhVKmugNUrX8Smda9i/vuPwfEnH42Zs7pRaasoQcRJpnYB9vYOYeO6V7Fhzcvo2z2q2txhsR1ERdOaMh1fQc2jrAQY37YLbIrMzxpYFqQITYEj3bTRNw6qytZSgJEtVYTTI4TqEYVU02BJi1VngGFkXwIxWjBZDrnFqYAueU3yEM2Zc+UUwaJNcmdOkw7WNFryt7jkDUhClMQRokYdQTFQC4vtHe0oFksqgldH66gO1dGoZygWtNZ50KKYmfbD5jU2Rv5KXYQoqIIdORkok1vsIpEZoiQgtkYoDnUgCMuI2F6U5zfAWtPc/cgQsJQhfqkNYd8slFo69ZzDbaNJhpn2clE+UglmzqFX3Mp54XLhOqu6QmPwhw3WMrjObJLsylSVJCpl2d3cgIUIgpL6JwcXjBVMDU5K88zsCvj52ApBnjdJxhA3RlUu9WeS+pgQhWIbiuUuZY1JXEOjPopMxM3PHKkyN0Sh1IZyuRNcDlBUu1/jC3krsmz8tqX3H7BYD0YC/lOR0SdIR0AD3jzxYbet7fNAzNsSlYvKoTd01Du4OsezwO0BMgMe1uzdKn4O3qamQqEdYdjWtN/jcrg8t6TQLNRTncIk1VpTeR75Rrn9rmSninCZ1R99zUC2yeRY46dNT4wcPnfJncQLF0utMmpeLCDB85LVPavHvSVEbzzlzebdLjGzzwjkw0m3reXaU8wJF5QTFtgAZud8LJ9B5t0eetvmigviyJ9ck/8KYSvSpHbX0mX7/23TEyMpZ9cJke3htktjTyDMKrqXsmwVx73HVty+vyltmenASCux4P3n/xjxvAdB/gMSxvrsswCeIOGP57znGiyVJkFNW615v9MUP7wo48yeOBXXIR8H6Z+tG3+yjQlaAqLIPmEBcG/p2ERPoxG1Is9yjWDi/E2B0I0IV2ZbQJQvWJG3J+h6g9713bTXPJsgkFuJDajUtA2ST6j9tK7JF0keveR3Dx6w7R0fm+vre35LT8/73yIWLGIUBP4MTQdGvXSs1uiYB8yaP/M0Kdvd9kkv9zSZOZblxMQ9IEH5AmMegLkneH1uDrtpaoXpDXTMfoK2oHy6HagpMmsIkV5157KZd/7Z5wb37l2zvrv7lI2MBQs4L7a5tVj3mBsZn7cSDvI+m3EBxgPH9po6ssaabOBjbmc3UEK1ps/MknNTEHTguXOLfPaf7x4zb9VP/j0M5Q5Tuluk6RV3Lpu59C8+OKmFsHrLzJkL7hNCdDPGD2e8zGB7acwvJwM3jWUmXjCjeUbeA47W/JuaktyNte3nzDdpu8ZiwDO/sQmeb6fBC56W9bEAgeo3iFRk2V0ZxZffuWzWs3/Vw9Pz599wGlD8DCDOJManSa3p3l7o2tNuoYLZpzbgqkplzsxkEuYvKeSvXWagCSstjojxXJDe84suNjFtTZyKpgeZ7WE8WAHg53f8fsYz/6+nx+3PvHnfmcpYMI+ILWKMzieEB0rVMxvw3Ho6ef0F5mnbCMPFlMDbO2ITMkHQFHj9J0x8skO5lQkC307g9xHY8qwUrrv77unv6fH5/wP6sVDm+4J0cwAAAABJRU5ErkJggg==
// @grant        GM_setClipboard
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @connect      store.steampowered.com
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    const CONFIG = {
        redeemDelay: 220,
        humbleRedeemDelay: 420,
        digRevealDelay: 800,
        fetchDelay: 90,
        domRevealWait: 700,
        autoScanDetail: true,
        autoCopyAfterRedeem: true,
        enableFanatical: true,
        enableHumble: true,
        enableDig: true,
        enableSteamActivate: true,
        steamSessionId: '',
        steamActivateDelay: 2000,
        noKeyTypes: ['software', 'ebook', 'book', 'magazine', 'comic', 'voucher', 'coupon'],
        noKeyNameRe: /(?:voucher|coupon|折扣券|优惠券|優惠券|\d\s*%\s*off)/i,
        noKeyBonusRe: /^\s*(?:奖金|獎金|奖品|獎品|赠品|贈品|prize|bonus)\s*[：:]/i,
    };

    const PERSIST_KEYS = [
        'redeemDelay', 'humbleRedeemDelay', 'digRevealDelay', 'fetchDelay', 'domRevealWait',
        'autoCopyAfterRedeem',
        'enableFanatical', 'enableHumble', 'enableDig', 'enableSteamActivate',
        'steamSessionId', 'steamActivateDelay',
    ];
    const CONFIG_DEFAULTS = {};
    for (const k of PERSIST_KEYS) CONFIG_DEFAULTS[k] = CONFIG[k];

    const W = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const HB = 'https://www.humblebundle.com';

    function escapeHtml(v) {
        return String(v === null || v === undefined ? '' : v)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function lsGet(key) {
        try {
            const v = W.localStorage.getItem(key);
            if (v !== null && v !== undefined) return v;
        } catch (e) {}
        try {
            const v = localStorage.getItem(key);
            if (v !== null && v !== undefined) return v;
        } catch (e) {}
        return null;
    }

    function formEncode(pairs) {
        return pairs.map((p) => encodeURIComponent(p[0]) + '=' + encodeURIComponent(p[1])).join('&');
    }

    const STORE_CONFIG = 'ksd_config';
    const STORE_ACTIVATED = 'ksd_activated';

    function gmGet(key, def) {
        try {
            if (typeof GM_getValue === 'function') {
                const v = GM_getValue(key, null);
                if (v !== null && v !== undefined) return v;
            }
        } catch (e) {}
        try {
            const v = W.localStorage.getItem(key);
            if (v !== null && v !== undefined) return v;
        } catch (e) {}
        return def;
    }

    function gmSet(key, val) {
        try {
            if (typeof GM_setValue === 'function') { GM_setValue(key, val); return; }
        } catch (e) {}
        try { W.localStorage.setItem(key, val); } catch (e) {}
    }

    function loadConfig() {
        let saved = {};
        try { saved = JSON.parse(gmGet(STORE_CONFIG, '{}')) || {}; } catch (e) { saved = {}; }
        for (const k of PERSIST_KEYS) {
            if (!Object.prototype.hasOwnProperty.call(saved, k)) continue;
            const v = saved[k];
            const def = CONFIG_DEFAULTS[k];
            if (typeof v === typeof def) CONFIG[k] = v;
        }
    }

    function saveConfig() {
        const out = {};
        for (const k of PERSIST_KEYS) out[k] = CONFIG[k];
        gmSet(STORE_CONFIG, JSON.stringify(out));
    }

    function resetConfig() {
        for (const k of PERSIST_KEYS) CONFIG[k] = CONFIG_DEFAULTS[k];
        saveConfig();
        if (CONFIG.steamSessionId) STEAM.sessionId = CONFIG.steamSessionId;
    }

    loadConfig();

    function readAuth() {
        let anonid = '', token = '', atok = '';
        try { anonid = (JSON.parse(lsGet('bsanonymous') || '{}') || {}).id || ''; } catch (e) {}
        try { token = (JSON.parse(lsGet('bsauth') || '{}') || {}).token || ''; } catch (e) {}
        try { atok = (JSON.parse(lsGet('bsatok') || '{}') || {}).value || ''; } catch (e) {}
        state.authMissing = !(anonid || token || atok);
        return { anonid, token, atok };
    }

    function humbleCsrf() {
        const m = String(document.cookie || '').match(/(?:^|;\s*)csrf_cookie=([^;]+)/);
        return m ? decodeURIComponent(m[1].trim()) : '';
    }

    async function sendRequest(url, opt) {
        const o = opt || {};
        const doFetch = (typeof W.fetch === 'function') ? W.fetch : fetch;
        const res = await doFetch.call(W, url, {
            method: o.method || 'GET',
            body: o.body,
            headers: o.headers,
            credentials: 'include',
            cache: 'no-store',
        });

        if (!res.ok) {
            if ((res.status === 401 || res.status === 403) && SITE.onAuthError) SITE.onAuthError();
            let extra = '';
            try {
                const t = await res.text();
                if (t) extra = ' · ' + t.slice(0, 160);
            } catch (e) {}
            throw new Error('HTTP ' + res.status + extra);
        }

        const text = await res.text();
        if (!text) return null;
        try { return JSON.parse(text); } catch (e) { return text; }
    }

    async function apiFetch(url, options) {
        return SITE.request(url, options);
    }

    const REDEEM_FAIL_RE = [
        [/deplet|exhaust/i, '当前无库存'],
        [/out of stock|no (?:more )?keys?|no longer available|unavailable|not available|sold out/i, '当前无库存'],
        [/already|claimed|has been redeemed/i, '该 Key 已领取过'],
        [/expir/i, '已过期'],
        [/log ?in|sign ?in|unauthor|not authenticated/i, '未登录，请重新登录'],
        [/region|country|geo-?block/i, '地区限制'],
        [/csrf|verif|token/i, 'CSRF 校验失败，刷新页面重试'],
    ];

    function maskKeyLike(s) {
        return String(s).replace(/\b[A-Z0-9]{4,}(?:-[A-Z0-9]{4,})+\b/g, '*****');
    }

    function looksLikeKey(v) {
        const t = String(v === null || v === undefined ? '' : v).trim();
        if (!t || t.length > 200) return false;
        if (/[\r\n]/.test(t)) return false;
        if (t.charAt(0) === '{' || t.charAt(0) === '[') return false;
        if (/<[a-z!/]|<\/(?:html|body|div|head|p)\b/i.test(t)) return false;
        return true;
    }

    function respTexts(resp) {
        if (resp === null || resp === undefined) return [];
        if (typeof resp !== 'object') return [String(resp)];
        const out = [];
        for (const k of ['error_msg', 'message', 'msg', 'detail', 'reason', 'error', 'errors', 'code']) {
            const v = resp[k];
            if (typeof v === 'string' && v.trim()) out.push(v.trim());
            else if (Array.isArray(v)) {
                for (const it of v) if (typeof it === 'string' && it.trim()) out.push(it.trim());
            }
        }
        if (!out.length) out.push(JSON.stringify(resp));
        return out;
    }

    function redeemFailReason(resp) {
        const texts = respTexts(resp);
        const flat = texts.join(' · ').replace(/\s+/g, ' ').trim();
        if (!flat) return '接口没有返回内容';
        if (flat.charAt(0) === '<') return '返回的是网页而不是 Key，可能未登录';
        const hit = REDEEM_FAIL_RE.find((p) => p[0].test(flat));
        if (hit) return hit[1];
        const human = texts.find((t) => /\s/.test(t));
        if (human) return '接口报错：' + human.slice(0, 120);
        return '返回里没有 Key：' + maskKeyLike(flat).slice(0, 120);
    }

    function gmRequest(opt) {
        return new Promise((resolve, reject) => {
            if (typeof GM_xmlhttpRequest !== 'function') {
                reject(new Error('缺少跨站请求权限，请在脚本管理器里重新授权'));
                return;
            }
            GM_xmlhttpRequest({
                method: opt.method || 'GET',
                url: opt.url,
                headers: opt.headers || {},
                data: opt.data,
                timeout: opt.timeout || 20000,
                onload: resolve,
                onerror: () => reject(new Error('网络错误')),
                ontimeout: () => reject(new Error('请求超时')),
            });
        });
    }

    const STEAM = {
        home: 'https://store.steampowered.com/',
        register: 'https://store.steampowered.com/account/ajaxregisterkey/',
        sessionId: '',

        async fetchSessionId() {
            const res = await gmRequest({ method: 'GET', url: STEAM.home });
            const text = String(res.responseText || '');
            const sid = (text.match(/g_sessionID\s*=\s*"([^"]+)"/) || [])[1] || '';
            const acc = (text.match(/g_AccountID\s*=\s*(\d+)/) || [])[1] || '0';
            if (!sid || Number(acc) <= 0) throw new Error('未登录 Steam，读不到 sessionID');
            STEAM.sessionId = sid;
            CONFIG.steamSessionId = sid;
            saveConfig();
            return sid;
        },

        async ensureSessionId(force) {
            if (!force) {
                if (STEAM.sessionId) return STEAM.sessionId;
                if (CONFIG.steamSessionId) { STEAM.sessionId = CONFIG.steamSessionId; return STEAM.sessionId; }
            }
            return await STEAM.fetchSessionId();
        },

        dropSession() {
            STEAM.sessionId = '';
            CONFIG.steamSessionId = '';
            saveConfig();
        },

        resultText(r) {
            if (!r || typeof r !== 'object') return '无返回';
            if (r.success === 1) {
                const info = r.purchase_receipt_info;
                const names = [];
                if (info && Array.isArray(info.line_items)) {
                    for (const it of info.line_items) if (it && it.line_item_description) names.push(it.line_item_description);
                }
                return '成功' + (names.length ? ' · ' + names.join(', ') : '');
            }
            const code = r.purchase_result_details;
            const errors = {
                14: '激活码错误', 15: '已被使用', 9: '产品已拥有', 13: '地区限制',
                24: '未拥有基础游戏', 36: '需要 PS3 激活', 50: '礼物卡/钱包码', 53: '激活受限',
            };
            return '失败 · ' + (errors[code] || ('错误码 ' + (code === undefined ? '未知' : code)));
        },

        async activateOne(key, retried) {
            const sid = await STEAM.ensureSessionId(false);
            const res = await gmRequest({
                method: 'POST',
                url: STEAM.register,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'Origin': 'https://store.steampowered.com',
                    'Referer': 'https://store.steampowered.com/account/registerkey',
                },
                data: formEncode([['product_key', key], ['sessionid', sid]]),
            });
            if (res.status !== 200) {
                STEAM.dropSession();
                if (!retried) {
                    await STEAM.ensureSessionId(true);
                    return await STEAM.activateOne(key, true);
                }
                throw new Error('HTTP ' + res.status);
            }
            let json = null;
            try { json = JSON.parse(res.responseText); } catch (e) { throw new Error('返回无法解析'); }
            return { json: json, text: STEAM.resultText(json) };
        },
    };

    const FANATICAL = {
        id: 'fanatical',
        dom: true,
        api: {
            list: 'https://www.fanatical.com/api/user/orders',
            detail: (id) => 'https://www.fanatical.com/api/user/orders/' + encodeURIComponent(id),
            redeem: 'https://www.fanatical.com/api/user/orders/redeem',
        },
        redeemDelay: () => CONFIG.redeemDelay,
        onAuthError: null,

        getRoute() {
            const p = location.pathname.replace(/\/+$/, '');
            const locale = '(?:[A-Za-z]{2}(?:-[A-Za-z]{2})?\\/)?';
            if (new RegExp('/' + locale + 'orders$', 'i').test(p)) return { type: 'list' };
            const m = p.match(new RegExp('/' + locale + 'orders/([^/]+)$', 'i'));
            if (m) return { type: 'detail', orderId: decodeURIComponent(m[1]) };
            return { type: 'other' };
        },

        routeUiKey(route) {
            if (route.type === 'detail') return 'detail:' + route.orderId;
            return route.type + ':' + location.pathname + location.search;
        },

        routeKey(route) {
            return route.type === 'detail' ? ('detail:' + route.orderId) : ('list:' + location.pathname);
        },

        showScope: (route) => route.type === 'list',
        defaultScope: () => 'page',

        async request(url, opt) {
            const o = opt || {};
            const auth = readAuth();
            if (state.authMissing && !state.authWarned) {
                state.authWarned = true;
                log('未读到登录态，接口返回空列表');
            }
            const headers = Object.assign({
                'anonid': auth.anonid,
                'authorization': auth.token,
                'content-type': 'application/json; charset=utf-8',
            }, o.headers || {});
            return sendRequest(url, { method: o.method || 'GET', body: o.body, headers: headers });
        },

        orderUrl(orderId) {
            const m = location.pathname.match(/^\/([A-Za-z]{2}(?:-[A-Za-z]{2})?)(?:\/|$)/);
            const prefix = m ? '/' + m[1] : '';
            return location.origin + prefix + '/orders/' + encodeURIComponent(orderId);
        },

        async listOrderIds() {
            const list = await apiFetch(FANATICAL.api.list);
            const arr = Array.isArray(list) ? list
                : (list && (list.orders || list.items || list.data)) || [];
            return arr.map((o) => (o && (o._id || o.id)) || '').filter(Boolean);
        },

        extractIdsFromDom() {
            const ids = [];
            const seen = new Set();
            const links = document.querySelectorAll('a[href*="/orders/"]');
            for (const a of Array.from(links)) {
                const href = a.getAttribute('href') || '';
                const m = href.match(/\/orders\/([^/?#]+)/);
                if (!m) continue;
                const id = decodeURIComponent(m[1]);
                if (id && !seen.has(id)) { seen.add(id); ids.push(id); }
            }
            return ids;
        },

        extractRows(order) {
            const rows = [];
            if (!order || !Array.isArray(order.items)) return rows;

            const orderId = order._id || order.id || '';
            const atok = readAuth().atok;

            const addGame = (game, groupName, bid, parentType) => {
                if (!game || typeof game !== 'object') return;
                if (game.status === 'refunded') return;
                if (!game.name) return;

                const name = String(game.name);
                const key = (typeof game.key === 'string' ? game.key : '') || '';
                const type = normalizeType(game, parentType);
                const byName = CONFIG.noKeyNameRe.test(name);
                const byBonus = CONFIG.noKeyBonusRe.test(name);
                const noKey = byName || byBonus || isNoKeyType(type);

                rows.push({
                    name: name,
                    group: groupName || '未分组',
                    orderId: orderId,
                    orderName: orderId,
                    key: key,
                    status: game.status || '',
                    type: type,
                    redeemable: !noKey,
                    skipReason: noKey
                        ? (byName ? '优惠券/折扣券' : (byBonus ? '赠品/抽奖条目' : ('type=' + type)))
                        : '',
                    payload: Object.assign({}, game, {
                        atok: atok,
                        oid: orderId,
                        pid: game.pid || game._id,
                        iid: game.iid,
                        serialId: game.serialId,
                        bid: (bid !== undefined && bid !== null) ? bid : game._id,
                    }),
                });
            };

            for (const item of order.items) {
                if (!item || typeof item !== 'object') continue;
                if (item.status === 'refunded') continue;

                const itemType = normalizeType(item);
                const isBundle = Array.isArray(item.bundles) && item.bundles.length > 0;
                if (isBundle) {
                    const bundleName = item.pickAndMix || item.name || 'Bundle';
                    for (const tier of item.bundles) {
                        const games = (tier && Array.isArray(tier.games)) ? tier.games : [];
                        for (const g of games) addGame(g, bundleName, item._id, itemType);
                    }
                } else {
                    addGame(item, item.name || '单个游戏', item._id, itemType);
                }
            }
            return rows;
        },

        async redeemRow(row) {
            const resp = await apiFetch(FANATICAL.api.redeem, {
                method: 'POST',
                body: JSON.stringify(row.payload),
            });
            const key = (resp && typeof resp === 'object')
                ? (resp.key || (resp.item && resp.item.key) || (resp.data && resp.data.key) || '')
                : resp;
            if (looksLikeKey(key)) return String(key).trim();
            throw new Error(redeemFailReason(resp));
        },
    };

    const HUMBLE_NO_KEY = ['keyless', 'voucher', 'softwarebundle', 'freegame'];
    const CHOICE_RE = /^(.+?)_(?:[a-z]+_)?c?hoice_[a-z][a-z_]*$/;

    function humbleCategory(machineName) {
        const mn = String(machineName || '').toLowerCase();
        if (!mn) return 'other';
        if (mn.indexOf('_keyless') >= 0) return 'keyless';
        if (mn.indexOf('voucher') >= 0 || mn.indexOf('_giftcard') >= 0 || mn.indexOf('_coupon') >= 0) return 'voucher';
        if (mn.indexOf('_softwarebundle') >= 0) return 'softwarebundle';
        if (mn.indexOf('_freegame') >= 0) return 'freegame';
        if (mn.indexOf('_bundle_') < 0 && mn.indexOf('_bundle') !== mn.length - 7 && CHOICE_RE.test(mn)) return 'choice';
        if (mn.indexOf('_monthly_') >= 0 || /_monthly$/.test(mn)) return 'monthly';
        if (mn.indexOf('_bundle_') >= 0 || /_bundle$/.test(mn)) return 'bundle';
        return 'other';
    }

    function humblePickKey(resp) {
        if (typeof resp === 'string') return resp;
        if (resp && typeof resp === 'object') {
            for (const k of ['key', 'redeemed_key_val', 'key_val']) {
                if (typeof resp[k] === 'string' && resp[k]) return resp[k];
            }
        }
        return '';
    }

    function choiceShortId(machineName) {
        const m = String(machineName || '').toLowerCase().match(CHOICE_RE);
        return m ? m[1] : '';
    }

    const HB_CHOSEN_STORE = 'ksd_hb_chosen_orders';
    const HB_ALREADY_CHOSEN_RE = /已经做出了选择|已经选择|already (?:made|make) your choice|already chosen|have already made/i;
    let hbChosenOrders = new Set();

    function hbChosenLoad() {
        let v = null;
        try { v = JSON.parse(gmGet(HB_CHOSEN_STORE, '[]') || '[]'); } catch (e) { v = null; }
        hbChosenOrders = new Set(Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x) : []);
    }

    function hbChosenAdd(gamekey) {
        if (!gamekey) return;
        hbChosenOrders.add(gamekey);
        try { gmSet(HB_CHOSEN_STORE, JSON.stringify(Array.from(hbChosenOrders).slice(-300))); } catch (e) {}
    }

    async function humbleChooseContent(gamekey, machineName) {
        if (choiceDone.has(gamekey)) return;
        choiceDone.add(gamekey);
        const pending = [];
        for (const r of state.rows) {
            const raw = (r && r.raw) || {};
            if (!raw.choice || raw.chosen || r.key || raw.gamekey !== gamekey) continue;
            pending.push(r);
        }
        if (!pending.length) return;
        if (hbChosenOrders.has(gamekey)) {
            for (const r of pending) r.raw.chosen = true;
            return;
        }
        const shorts = [];
        for (const r of pending) {
            const s = choiceShortId((r.raw || {}).machineName);
            if (!s || shorts.indexOf(s) >= 0) continue;
            shorts.push(s);
        }
        if (!shorts.length) {
            const own = choiceShortId(machineName);
            if (!own) return;
            shorts.push(own);
        }
        const pairs = [['gamekey', gamekey], ['parent_identifier', 'initial']];
        for (const s of shorts) pairs.push(['chosen_identifiers[]', s]);
        let resp = null;
        try {
            resp = await apiFetch(HUMBLE.api.choose, { method: 'POST', form: formEncode(pairs) });
        } catch (e) {
            log('选择 Choice 内容失败：' + e.message);
            return;
        }
        if (resp && resp.success) {
            for (const r of pending) r.raw.chosen = true;
            log('已选入 Choice 内容 ' + shorts.length + ' 个');
            return;
        }
        const flat = respTexts(resp).join(' ').replace(/\s+/g, ' ').trim();
        if (HB_ALREADY_CHOSEN_RE.test(flat)) {
            hbChosenAdd(gamekey);
            for (const r of pending) r.raw.chosen = true;
            log('该订单内容已选过，跳过选择');
            return;
        }
        log('选择 Choice 内容失败：' + (flat ? maskKeyLike(flat).slice(0, 100) : '接口没有返回内容'));
    }

    const HB_KEY_RE = /^(?:[A-Za-z0-9]{4,6}(?:-[A-Za-z0-9]{4,6}){2,4}|(?=[A-Z0-9]*[A-Z])(?=[A-Z0-9]*\d)[A-Z0-9]{12,24})$/;
    const HB_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const HB_CONTENT_RE = /^\/home\/library\/content\/([0-9a-fA-F-]{8,})$/;
    const HB_BUNDLE_RE = /^\/home\/library\/([0-9a-fA-F-]{8,})$/;
    const HB_GROUP_RE = /^\/home\/library\/group\/([0-9a-fA-F-]{8,})$/;
    const HB_BTN_RE = /兑换|领取|获取|揭示|Reveal|Redeem|Steam|Claim|Key/i;
    const HB_REGION_RE = /您所在地区|地区.{0,12}(?:不可用|无法|不支持|不能)|(?:not available|unavailable) in your (?:region|country)/i;
    const HB_NOKEY_RE = /暂时(?:不可用|缺货|无货|无法提供|无法兑换)|temporarily (?:unavailable|out of stock)|apologi[sz]e for the delay/i;
    const HB_EXPIRED_RE = /密钥已于[^。\n]{0,24}过期|密钥已过期|key (?:has )?expired/i;
    const HB_REDEEMED_RE = /Redeemed on|Already redeemed|Claimed on|已在.{0,24}兑换|已兑换|已领取/i;
    const HB_HELP_BTN_RE = /如何兑换|兑换说明|兑换指南|how to redeem|redemption instructions|redeem instructions/i;
    const HB_COUPON_RE = /coupon|voucher|优惠券|折扣券/i;
    const HB_KEY_TTL = 600000;
    let hbNewCache = false;
    const hbKeyCache = {};

    function hbNewSite() {
        if (hbNewCache) return true;
        if (HB_CONTENT_RE.test(location.pathname) || HB_BUNDLE_RE.test(location.pathname)) { hbNewCache = true; return true; }
        if (document.querySelector('script[src*="/_next/"]')) { hbNewCache = true; return true; }
        return false;
    }

    function hbNewColumn() {
        const sec = pickVisible('main section') || document.querySelector('main section');
        if (sec) {
            const kids = Array.from(sec.children);
            const aside = kids.find((c) => c.tagName === 'ASIDE');
            if (aside) {
                const col = aside.nextElementSibling;
                if (col && col.tagName === 'DIV') return col;
            }
            const col = kids.find((c) => c.tagName === 'DIV');
            if (col) return col;
        }
        const h1 = document.querySelector('main h1');
        if (h1) {
            let el = h1;
            let guard = 0;
            while (el.parentElement && el.parentElement.tagName !== 'MAIN' && guard++ < 6) el = el.parentElement;
            if (el !== h1 && el.parentElement && el.parentElement.tagName === 'MAIN') return el;
        }
        return null;
    }

    function hbFlightText(html) {
        const text = String(html || '');
        let out = '';
        const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
        let m;
        while ((m = re.exec(text))) {
            try { out += JSON.parse(m[1]); } catch (e) {}
        }
        if (out) return out;
        return text.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }

    function hbParseKey(html) {
        const text = hbFlightText(html);
        if (!text) return null;
        const key = hbKeyIn(text);
        if (!key) return null;
        const at = text.indexOf('"' + key + '"');
        const near = at >= 0 ? text.slice(Math.max(0, at - 1200), at + 800) : '';
        const rd = /"redeemedAt"\s*:\s*"([^"]+)"/.exec(near);
        const ex = /"unavailableAfter"\s*:\s*"([^"]+)"/.exec(near);
        return { key: key, redeemedAt: rd ? rd[1] : '', expires: ex ? ex[1] : '' };
    }

    function hbKeyIn(text) {
        const m = /"keyFormatted"\s*:\s*"([^"]+)"/.exec(String(text || ''));
        if (!m) return '';
        const k = m[1].trim();
        return HB_KEY_RE.test(k) ? k : '';
    }

    function hbFieldNear(text, id, field) {
        const hole = new RegExp('"id"\\s*:\\s*"' + id + '"', 'i').exec(text);
        if (!hole) return '';
        const win = text.slice(Math.max(0, hole.index - 200), hole.index + 1600);
        const m = new RegExp('"' + field + '"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"').exec(win);
        return m ? m[1] : '';
    }

    function hbPropsOf(el) {
        const k = Object.keys(el || {}).find((x) => x.indexOf('__reactProps$') === 0);
        return k ? el[k] : null;
    }

    function hbFiberOf(el) {
        const keys = Object.keys(el || {});
        const k = keys.find((x) => x.indexOf('__reactFiber$') === 0)
            || keys.find((x) => x.indexOf('__reactInternalInstance$') === 0);
        return k ? el[k] : null;
    }

    function hbEntInProps(p) {
        if (!p || typeof p !== 'object') return null;
        const c = p.entitlement
            || (p.cta && p.cta.props && p.cta.props.entitlement)
            || (p.item && p.item.entitlement)
            || (p.data && p.data.entitlement);
        if (c && HB_UUID_RE.test(String(c.id || ''))) return c;
        return hbEntDeep(p);
    }

    function hbEntDeep(root) {
        const seen = new Set();
        const walk = (v, d) => {
            if (!v || typeof v !== 'object' || d > 3 || seen.has(v)) return null;
            seen.add(v);
            if (HB_UUID_RE.test(String(v.id || '')) && ('redemptionData' in v)) return v;
            const keys = Object.keys(v);
            for (let i = 0; i < keys.length; i++) {
                const k = keys[i];
                if (k === 'children' || k === 'ref' || k === 'key') continue;
                const hit = walk(v[k], d + 1);
                if (hit) return hit;
            }
            return null;
        };
        return walk(root, 0);
    }

    function hbEntitlementOf(el) {
        let n = el;
        for (let i = 0; i < 14 && n; i++) {
            let f = hbFiberOf(n);
            for (let j = 0; j < 20 && f; j++) {
                const e = hbEntInProps(f.memoizedProps);
                if (e) return e;
                f = f.return;
            }
            const hit = hbEntInProps(hbPropsOf(n));
            if (hit) return hit;
            n = n.parentElement;
        }
        return null;
    }

    function hbCardBtn(el) {
        const t = String((el && el.textContent) || '').trim();
        if (!t || !HB_BTN_RE.test(t)) return false;
        if (HB_HELP_BTN_RE.test(t) || HB_REDEEMED_RE.test(t)) return false;
        return !(el.closest && el.closest('#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm'));
    }

    const HB_PLAT_MAP = {
        steam: 'Steam', gog: 'GOG', epic: 'Epic', origin: 'EA', ea: 'EA',
        uplay: 'Ubisoft', ubisoft: 'Ubisoft', battlenet: 'Battle.net', blizzard: 'Battle.net',
        drm_free: 'DRM Free', drmfree: 'DRM Free', download: 'DRM Free',
    };
    const HB_PLAT_ORDER = ['Steam', 'Epic', 'GOG', 'DRM Free'];
    const HB_PLAT_RE = [
        [/steam/i, 'Steam'], [/epic/i, 'Epic'], [/gog/i, 'GOG'], [/drm/i, 'DRM Free'],
        [/origin|\bea\b/i, 'EA'], [/ubisoft|uplay/i, 'Ubisoft'], [/battle\.?net|blizzard/i, 'Battle.net'],
    ];

    function hbPlatIcon(el) {
        if (!el || !el.querySelectorAll) return '';
        let n = el;
        for (let i = 0; i < 4 && n; i++) {
            let hits = [];
            try { hits = Array.from(n.querySelectorAll('img[alt],img[src],svg title')); } catch (e) { hits = []; }
            for (const im of hits) {
                const t = String(im.getAttribute('alt') || '') + ' '
                    + String(im.getAttribute('src') || '') + ' ' + String(im.textContent || '');
                for (const [re, name] of HB_PLAT_RE) if (re.test(t)) return name;
            }
            n = n.parentElement;
        }
        return '';
    }

    function hbPlatName(raw) {
        const t = String(raw || '').trim().toLowerCase();
        if (!t) return '';
        if (HB_PLAT_MAP[t]) return HB_PLAT_MAP[t];
        for (const [re, name] of HB_PLAT_RE) if (re.test(t)) return name;
        return t.charAt(0).toUpperCase() + t.slice(1);
    }

    function hbPlatOf(e, el) {
        const ic = hbPlatIcon(el);
        if (ic) return ic;
        return hbPlatName(e && e.type) || '其他';
    }

    function hbPlatOfRow(r) {
        if (r && r.plat) return hbPlatName(r.plat) || '其他';
        return hbPlatName(r && r.type) || '其他';
    }

    function hbEntRedeemed(e) {
        if (!e || typeof e !== 'object') return false;
        const rd = (e.redemptionData && typeof e.redemptionData === 'object') ? e.redemptionData : {};
        if (e.isRedeemed === true || e.redeemed === true) return true;
        if (rd.isRedeemed === true || rd.redeemed === true) return true;
        if (rd.redeemedAt || rd.redeemedOn || rd.redeemed_at || rd.redeemedDate) return true;
        const st = String(rd.status || e.redemptionStatus || e.status || '').toLowerCase();
        if (st === 'redeemed' || st === 'claimed') return true;
        const txt = String(rd.statusText || rd.message || rd.label || rd.redeemedMessage || '');
        if (txt && HB_REDEEMED_RE.test(txt)) return true;
        return false;
    }

    function hbRedeemedIn(el) {
        if (!el || !el.closest) return false;
        let n = el;
        for (let i = 0; i < 6 && n; i++) {
            let links = 0;
            try { links = n.querySelectorAll('a[href*="/home/library/content/"]').length; } catch (e) { links = 0; }
            if (links > 1) return false;
            const t = String(n.textContent || '').replace(/\s+/g, ' ').trim();
            if (t.length <= 600 && HB_REDEEMED_RE.test(t)) return true;
            n = n.parentElement;
        }
        return false;
    }

    function hbParkOf(plat, type, el, nm) {
        if (el && hbRedeemedIn(el)) return 'redeemed';
        if (HB_COUPON_RE.test(String(type || '')) || HB_COUPON_NAME_RE.test(String(nm || ''))) return 'coupon';
        if (HB_GONE_NAME_RE.test(String(nm || '').trim())) return 'gone';
        if (/keyless/i.test(String(type || ''))) return 'claim';
        if (plat === 'DRM Free') return 'drm';
        return '';
    }

    const HB_PARK_NOTE = {
        redeemed: '已兑换', coupon: '优惠券', claim: '待领取', keyless: '无需 Key',
        drm: 'DRM Free 下载', gone: '页面无内容',
    };
    const HB_COUPON_NAME_RE = /\d+\s*%\s*off|off\d+%|coupon|voucher|折扣券|优惠券/i;
    const HB_GONE_NAME_RE = /^No Content$/i;
    const HB_NOKEY_NOTE = '缺Key';
    const HB_EXPIRED_NOTE = '已过期';
    const HB_REGION_NOTE = '地区不可用';
    const HB_PROBE_REV = 2;

    function hbEntsWithEl(root) {
        const out = [];
        const seen = {};
        const scope = root || document;
        for (const b of Array.from(scope.querySelectorAll('button'))) {
            if (!hbCardBtn(b)) continue;
            const e = hbEntitlementOf(b);
            if (!e) continue;
            const id = String(e.id).toLowerCase();
            if (seen[id]) continue;
            seen[id] = 1;
            out.push({ e: e, el: b });
        }
        return out;
    }

    function hbEntitlements(root) {
        return hbEntsWithEl(root).map((x) => x.e);
    }

    function hbPurItemOf(e, a, pack, el) {
        const rd = (e.redemptionData && typeof e.redemptionData === 'object') ? e.redemptionData : {};
        const k = String(rd.keyFormatted || '').trim();
        const key = HB_KEY_RE.test(k) ? k : '';
        const fallback = String((a && a.textContent) || '').replace(/\s+/g, ' ').trim();
        const name = String(e.title || '').trim() || fallback.slice(0, 80);
        const platOf = hbPlatOf(e, el || a);
        const park = key ? '' : (hbEntRedeemed(e) ? 'redeemed' : hbParkOf(platOf, e.type, el || a, name));
        let note = HB_PARK_NOTE[park] || '';
        let redeemable = !park && !e.outOfStock && !e.expired;
        if (!key && !park) {
            if (e.outOfStock) { note = HB_NOKEY_NOTE; redeemable = true; }
            else if (e.expired) { note = HB_EXPIRED_NOTE; redeemable = false; }
        }
        return {
            id: String(e.id || '').toLowerCase(),
            name: name,
            bundle: String(e.subTitle || '').trim() || hbBundleFromText(fallback, e.title) || '未分组',
            type: String(e.type || 'steam'),
            plat: park === 'coupon' ? '优惠券' : (park === 'gone' ? '无内容' : platOf),
            key: key,
            redeemable: redeemable,
            park: park,
            note: note,
            path: hbPathOf(a),
            pack: pack ? String(pack).toLowerCase() : '',
        };
    }

    function hbPathOf(a, root) {
        const raw = String((a && a.getAttribute('href')) || '');
        if (!raw) return '';
        if (raw.charAt(0) === '/') return raw.split(/[?#]/)[0];
        try { return new URL(raw, (root && root.baseURI) || location.href).pathname; } catch (e) { return ''; }
    }

    function hbBundleFromText(txt, title) {
        const t = String(txt || '').replace(/\s+/g, ' ').trim();
        const nm = String(title || '').replace(/\s+/g, ' ').trim();
        if (!t || !nm) return '';
        const i = t.indexOf(nm);
        if (i < 0) return '';
        const rest = t.slice(i + nm.length).replace(/^[\s·•|\-–—:：]+/, '').trim();
        if (rest.length < 3 || rest.length > 90 || rest === nm) return '';
        return rest;
    }

    const HB_LOOSE_NAME_RE = /^(?:open|view|details?|download|redeem|reveal|claim|get key|more|查看|详情|下载|兑换|领取|更多)$/i;
    const HB_BUNDLE_TAIL_RE = /((?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}\s+Humble Choice|[A-Z][\w'’:!&.\- ]{2,60}\s+Bundle)$/;

    function hbSplitCardText(txt) {
        const s = String(txt || '').replace(/\s+/g, ' ').trim();
        const m = HB_BUNDLE_TAIL_RE.exec(s);
        if (m && m.index > 0) {
            return { name: s.slice(0, m.index).trim(), bundle: m[1].trim() };
        }
        return { name: s, bundle: '' };
    }

    const HB_BANNER_LINK_RE = /out-of-stock-key|expired-key/i;

    function hbCardBannerNote(box) {
        const t = String((box && box.textContent) || '').replace(/\s+/g, ' ');
        if (HB_EXPIRED_RE.test(t)) return HB_EXPIRED_NOTE;
        if (HB_NOKEY_RE.test(t)) return HB_NOKEY_NOTE;
        return '';
    }

    function hbBannerCards(root, out, seen) {
        let as = [];
        try { as = Array.from(root.querySelectorAll('a[href]')); } catch (e) { as = []; }
        const loose = [];
        for (const a of as) {
            const href = String(a.getAttribute('href') || '');
            if (!HB_BANNER_LINK_RE.test(href)) continue;
            const note = hbCardBannerNote(hbCardBox(a));
            if (!note) continue;
            const expired = note === HB_EXPIRED_NOTE;
            const e = hbEntitlementOf(a);
            const id = String((e && e.id) || '').toLowerCase();
            if (!id) { loose.push({ a: a, note: note }); continue; }
            const at = out.findIndex((x) => x.id === id);
            if (at >= 0) {
                if (!out[at].key) { out[at].note = note; out[at].redeemable = !expired; }
                continue;
            }
            if (seen[id]) continue;
            const name = String((e && e.title) || '').trim();
            if (!name) continue;
            seen[id] = 1;
            out.push({
                id: id,
                name: name,
                bundle: String(e.subTitle || '').trim() || '未分组',
                type: String(e.type || 'steam'),
                plat: hbPlatOf(e, a),
                key: '',
                redeemable: !expired,
                park: '',
                note: note,
                path: '',
                pack: '',
            });
        }
        for (const x of loose) {
            const made = hbMarkByCard(x.a, x.note);
            if (made && !seen[made.id]) { seen[made.id] = 1; out.push(made); }
        }
        return out;
    }

    function hbCardBox(a) {
        let el = a;
        let box = null;
        for (let i = 0; i < 4 && el; i++) {
            const t = String(el.textContent || '').replace(/\s+/g, ' ');
            if (t.length > 300) break;
            let n = 0;
            try { n = el.querySelectorAll('a[href*="out-of-stock-key"],a[href*="expired-key"]').length; } catch (e) { n = 0; }
            if (n > 1) break;
            box = el;
            el = el.parentElement;
        }
        return box;
    }

    function hbMarkByCard(a, note) {
        const box = hbCardBox(a);
        if (!box) return null;
        const raw = String(box.textContent || '').replace(/\s+/g, ' ');
        const low = raw.toLowerCase();
        let hit = false;
        for (const r of hbPur.rows || []) {
            if (r.key) continue;
            const nm = String(r.name || '').trim().toLowerCase();
            if (nm.length < 3 || low.indexOf(nm) < 0) continue;
            hit = true;
            r.note = note;
            r.redeemable = note !== HB_EXPIRED_NOTE;
        }
        if (hit || note !== HB_EXPIRED_NOTE) return null;
        const cut = hbSplitCardText(raw.replace(HB_EXPIRED_RE, ' ').replace(/需要帮助.*$/, ' '));
        const nm = String(cut.name || '').trim();
        if (nm.length < 2 || nm.length > 90) return null;
        return {
            id: 'exp:' + nm.toLowerCase(), name: nm, bundle: cut.bundle || '未分组',
            type: 'steam', plat: '', key: '', redeemable: false,
            park: '', note: HB_EXPIRED_NOTE, path: '', pack: '',
        };
    }

    function hbItemsInDoc(doc, loose) {
        const out = [];
        const seen = {};
        const root = doc || document;
        for (const a of Array.from(root.querySelectorAll('a[href]'))) {
            const m = HB_CONTENT_RE.exec(hbPathOf(a, root));
            if (!m) continue;
            const id = m[1].toLowerCase();
            if (seen[id]) continue;
            const e = hbEntitlementOf(a);
            if (!e) {
                if (!loose) continue;
                if (a.closest && a.closest('#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm')) continue;
                const cut = hbSplitCardText(String(a.textContent || ''));
                const nm = cut.name;
                if (nm.length < 2 || nm.length > 90 || HB_LOOSE_NAME_RE.test(nm)) continue;
                seen[id] = 1;
                const gone = HB_GONE_NAME_RE.test(nm);
                const coupon = !gone && HB_COUPON_NAME_RE.test(nm);
                const park = gone ? 'gone' : (coupon ? 'coupon' : 'drm');
                out.push({
                    id: id, name: nm, bundle: cut.bundle || '未分组',
                    type: gone ? 'gone' : (coupon ? 'coupon' : 'download'),
                    plat: gone ? '无内容' : (coupon ? '优惠券' : 'DRM Free'),
                    key: '', redeemable: false, park: park, note: HB_PARK_NOTE[park],
                    path: hbPathOf(a, root), pack: '',
                });
                continue;
            }
            seen[id] = 1;
            out.push(hbPurItemOf(e, a, null, a));
        }
        return hbBannerCards(root, out, seen);
    }

    function hbPurEntsInDoc(doc, pack) {
        const root = doc || document;
        let anchors = [];
        try { anchors = hbItemsInDoc(root, !!pack); } catch (e) { anchors = []; }
        const hrefOf = {};
        const nokeyOf = {};
        const expOf = {};
        for (const a of anchors) {
            hrefOf[a.id] = a.path || '';
            if (a.note === HB_NOKEY_NOTE) nokeyOf[a.id] = 1;
            if (a.note === HB_EXPIRED_NOTE) expOf[a.id] = 1;
        }
        const out = [];
        const seen = {};
        for (const pair of hbEntsWithEl(root)) {
            const e = pair.e;
            const id = String(e.id || '').toLowerCase();
            if (!id || seen[id]) continue;
            seen[id] = 1;
            const it = hbPurItemOf(e, null, pack, pair.el);
            if (!it.name) continue;
            if (!it.key) {
                const near = hbKeyNear(pair.el);
                if (near) {
                    it.key = near;
                    it.note = '';
                    it.park = '';
                    it.redeemable = true;
                }
            }
            it.path = pack ? ('/home/library/group/' + pack) : (hrefOf[id] || '');
            it.reveal = hrefOf[id] || '';
            if (nokeyOf[id] && !it.key) { it.note = HB_NOKEY_NOTE; it.redeemable = true; }
            if (expOf[id] && !it.key) { it.note = HB_EXPIRED_NOTE; it.redeemable = false; }
            out.push(it);
        }
        for (const a of anchors) {
            if (seen[a.id]) continue;
            seen[a.id] = 1;
            if (pack && a.note !== HB_NOKEY_NOTE) {
                a.pack = pack;
                a.reveal = a.path || '';
                a.path = '/home/library/group/' + pack;
            }
            out.push(a);
        }
        return out;
    }

    function hbGroupCardsInDoc(doc) {
        const root = doc || document;
        const seen = {};
        const out = [];
        for (const a of Array.from(root.querySelectorAll('a[href]'))) {
            const m = HB_GROUP_RE.exec(hbPathOf(a, root));
            if (!m) continue;
            const id = m[1].toLowerCase();
            if (seen[id]) continue;
            seen[id] = 1;
            const name = String(a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90);
            out.push({ id: id, name: name });
        }
        return out;
    }

    function hbGroupIdsInDoc(doc) {
        return hbGroupCardsInDoc(doc).map((x) => x.id);
    }

    function hbBundleCards(root) {
        const scope = root || document;
        const out = [];
        const seen = {};
        for (const a of Array.from(scope.querySelectorAll('a[href]'))) {
            if (a.closest && a.closest('#ksd-panel')) continue;
            const m = HB_BUNDLE_RE.exec(hbPathOf(a, scope));
            if (!m) continue;
            const id = m[1].toLowerCase();
            if (seen[id]) continue;
            seen[id] = 1;
            const name = String(a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 90);
            out.push({ id: id, name: name });
        }
        return out;
    }

    function hbRowOf(ent) {
        const id = String(ent.id || '');
        const rd = (ent.redemptionData && typeof ent.redemptionData === 'object') ? ent.redemptionData : {};
        const key = String(rd.keyFormatted || '').trim();
        const hasKey = HB_KEY_RE.test(key);
        return {
            name: String(ent.title || ('条目 ' + id.slice(0, 8))),
            orderId: id,
            orderName: String(ent.subTitle || 'Humble 游戏库'),
            key: hasKey ? key : '',
            type: String(ent.type || 'steam'),
            redeemable: !ent.outOfStock && !ent.expired,
            skipReason: hasKey ? '' : (ent.outOfStock ? '当前无库存'
                : (ent.expired ? '密钥已过期' : '待刮')),
            raw: {
                itemId: id,
                hbNew: true,
                redeemedAt: String(ent.redeemedAt || ''),
                expires: String(ent.unavailableAfter || ''),
            },
        };
    }

    async function hbFillItem(it) {
        const cached = hbKeyCache[it.id];
        if (cached && Date.now() - cached.at < HB_KEY_TTL) {
            it.key = cached.key || '';
            it.redeemable = cached.redeemable;
            if (!it.name) it.name = cached.name || '';
            if (!it.bundle) it.bundle = cached.bundle || '';
            return;
        }
        const html = await sendRequest(HB + '/home/library/content/' + encodeURIComponent(it.id));
        const text = hbFlightText(html);
        it.key = hbKeyIn(text);
        if (!it.name) it.name = hbFieldNear(text, it.id, 'title');
        if (!it.bundle) it.bundle = hbFieldNear(text, it.id, 'subTitle');
        const emptyRed = /"redemptionData"\s*:\s*\{\s*\}/.test(text);
        it.redeemable = !!it.key || (/"redemptionData"\s*:\s*\{/.test(text) && !emptyRed);
        const hit = hbParseKey(html);
        it.redeemedAt = (hit && hit.redeemedAt) || '';
        it.expires = (hit && hit.expires) || '';
        hbKeyCache[it.id] = {
            at: Date.now(), key: it.key, redeemable: it.redeemable,
            name: it.name, bundle: it.bundle,
        };
    }

    async function hbReadRows(route) {
        let ents = hbEntitlements();
        if (!ents.length && route.type === 'detail') {
            const hasBtn = Array.from(document.querySelectorAll('button')).some(hbCardBtn);
            const late = hbNewSite() && route.kind === 'bundle';
            if (hasBtn || late) {
                setStatus('等待页面就绪');
                await hbWaitFor(() => hbEntitlements().length > 0, 8000);
                ents = hbEntitlements();
            }
        }
        if (ents.length) return ents.map(hbRowOf);

        const detailId = route.type === 'detail' ? route.orderId : '';
        if (!detailId) return [];

        const it = { id: detailId, name: '', bundle: '', type: '', redemption: null, src: 'detail' };
        try {
            await hbFillItem(it);
        } catch (e) {
            log('条目读取失败：' + detailId.slice(0, 8) + ' · ' + e.message);
        }
        const key = String(it.key || '').trim();
        if (!HB_KEY_RE.test(key)) {
            log('没读到带 Key 的条目');
            return [];
        }
        return [{
            name: it.name || ('条目 ' + detailId.slice(0, 8)),
            orderId: detailId,
            orderName: it.bundle || 'Humble 游戏库',
            key: key,
            type: it.type || 'steam',
            redeemable: true,
            skipReason: '',
            raw: {
                itemId: detailId,
                hbNew: true,
                redeemedAt: it.redeemedAt || '',
                expires: it.expires || '',
            },
        }];
    }

    function hbButtonFor(id, root) {
        const want = String(id || '').toLowerCase();
        if (!want) return null;
        for (const b of Array.from((root || document).querySelectorAll('button'))) {
            if (!hbCardBtn(b)) continue;
            const e = hbEntitlementOf(b);
            if (e && String(e.id).toLowerCase() === want) return b;
        }
        return null;
    }

    function hbClickConfirm(root) {
        const d = root || document;
        const scope = d.querySelector('[role="dialog"], [class*="modal"], [class*="lightbox"]') || d;
        const re = /^\s*(确认|确定|继续|同意|好的|是|Yes|Continue|Confirm|OK|Got it)\s*[.!]?\s*$/i;
        for (const b of Array.from(scope.querySelectorAll('button'))) {
            if (re.test(String(b.textContent || '').trim())) {
                try { b.click(); return true; } catch (e) {}
            }
        }
        return false;
    }

    function hbKeyFromProps(btn) {
        const e = btn ? hbEntitlementOf(btn) : null;
        const rd = (e && e.redemptionData && typeof e.redemptionData === 'object') ? e.redemptionData : {};
        const k = String(rd.keyFormatted || '').trim();
        return HB_KEY_RE.test(k) ? k : '';
    }

    async function hbWaitKeyOf(id, ms, root) {
        const end = Date.now() + (ms || 20000);
        while (Date.now() < end) {
            const k = hbKeyFromProps(hbButtonFor(id, root));
            if (k) return k;
            await sleep(400);
        }
        return '';
    }

    async function hbRevealRow(row, root) {
        const id = (row.raw && row.raw.itemId) || row.orderId;
        const btn = hbButtonFor(id, root);
        if (!btn) throw new Error('页面上找不到该条目');
        const already = hbKeyFromProps(btn);
        if (already) return already;
        if (!/兑换|Reveal|Redeem|Claim|获取|领取/i.test(String(btn.textContent || ''))) throw new Error('该条目没有兑换按钮');
        btn.click();
        let key = await hbWaitKeyOf(id, 6000, root);
        if (key) return key;
        if (hbClickConfirm(root)) key = await hbWaitKeyOf(id, 19000, root);
        if (key) return key;
        throw new Error('兑换后没有取到 Key');
    }

    function hbWaitFor(fn, ms) {
        return new Promise((resolve) => {
            const t0 = Date.now();
            const tick = () => {
                let ok = false;
                try { ok = !!fn(); } catch (e) { ok = false; }
                if (ok) return resolve(true);
                if (Date.now() - t0 > ms) return resolve(false);
                setTimeout(tick, 300);
            };
            tick();
        });
    }

    const HB_PUR_KEY = 'ksd_hb_pur';
    const HB_PUR_TTL = 3600000;
    const HB_PUR_REV = 2;
    const hbPurEmpty = () => ({
        last: 0, page: 0, done: [], rows: [], pick: [], mode: '', q: [], qi: 0, back: '', jump: 0, miss: 0,
        gs: 0, ok: 0, bad: 0, frm: 1, at: 0, packs: [], packRev: 1, rev: HB_PUR_REV, pickDim: 'bundle', checked: 0,
        anchor: '', libRev: 0, needFull: 0, total: 0, packRows: [], pageSize: 0,
    });
    const hbPurWhole = (s) => Number(s && s.last || 0) > 0 && (s.done || []).length >= Number(s.last || 0);
    let hbPur = hbPurEmpty();
    let hbPurBusy = false;
    let hbPurRun = false;
    let hbPurAbort = false;
    let hbPurVerifyRun = false;
    let hbPurAuto = false;
    let hbPurFr = null;
    let hbPurFrUrl = '';

    function hbPurLoad() {
        let v = null;
        try { v = JSON.parse(gmGet(HB_PUR_KEY, '') || '{}'); } catch (e) { v = null; }
        hbPur = (v && typeof v === 'object' && Array.isArray(v.rows)) ? v : hbPurEmpty();
        if (!Array.isArray(hbPur.pick)) hbPur.pick = [];
        if (!Array.isArray(hbPur.q)) hbPur.q = [];
        if (!Array.isArray(hbPur.rows)) hbPur.rows = [];
        if (!Array.isArray(hbPur.done)) hbPur.done = [];
        if (!Array.isArray(hbPur.packs)) hbPur.packs = [];
        if (!Array.isArray(hbPur.packRows)) hbPur.packRows = [];
        if (!hbPur.anchor) hbPur.anchor = '';
        if (!(Number(hbPur.pageSize) > 0)) hbPur.pageSize = 0;
        if (Number(hbPur.libRev || 0) >= 1 && Number(hbPur.libRev) < HB_LIB_REV) {
            hbPur.libRev = HB_LIB_REV;
            hbPur.needFull = 1;
            hbPur.anchor = '';
            hbPur.last = 0;
            hbPur.done = [];
        }
        if (hbPur.frm === undefined) hbPur.frm = 1;
        if (hbPur.pickDim !== 'plat') hbPur.pickDim = 'bundle';
        hbPur.jump = 0;
        if (!hbPur.packRev) {
            hbPur.packRev = 1;
            hbPur.done = [];
            hbPur.last = 0;
            hbPur.packs = [];
        }
        if (Number(hbPur.rev || 0) < HB_PUR_REV) {
            hbPur.rev = HB_PUR_REV;
            for (const r of hbPur.rows) {
                const k = String(r.key || '');
                if (!k || k.indexOf('-') >= 0) continue;
                if (/^[0-9A-Fa-f]{16}$|^[0-9A-Fa-f]{20}$/.test(k)) r.key = '';
            }
        }
        for (const r of hbPur.rows) {
            if (r.park !== 'keyless') continue;
            r.park = 'claim';
            r.note = HB_PARK_NOTE.claim;
            r.redeemable = false;
        }
        if (!hbPur.noKeyRev) {
            hbPur.noKeyRev = 1;
            for (const r of hbPur.rows) {
                if (r.key || r.note !== HB_REGION_NOTE) continue;
                r.note = HB_NOKEY_NOTE;
                r.redeemable = true;
            }
        }
        for (const r of hbPur.rows) {
            if (r.key || r.park !== 'redeemed' || !r.probed) continue;
            if (Number(r.probeRev || 0) >= HB_PROBE_REV) continue;
            r.park = 'claim';
            r.note = HB_PARK_NOTE.claim;
            r.redeemable = false;
            r.probed = 0;
        }
        for (const r of hbPur.rows) {
            if (r.park !== 'drm' || r.key) continue;
            const nm = String(r.name || '').trim();
            if (HB_GONE_NAME_RE.test(nm)) {
                r.park = 'gone'; r.note = HB_PARK_NOTE.gone; r.plat = '无内容';
            } else if (HB_COUPON_NAME_RE.test(nm)) {
                r.park = 'coupon'; r.note = HB_PARK_NOTE.coupon; r.plat = '优惠券';
            }
        }
        for (const r of hbPur.rows) {
            if (r.park || r.key || r.note) continue;
            const p = hbParkOf(hbPlatOfRow(r), r.type, null, r.name);
            if (!p) continue;
            r.park = p;
            r.note = HB_PARK_NOTE[p] || '';
            r.redeemable = false;
        }
        if (Date.now() - Number(hbPur.at || 0) > HB_PUR_TTL && !hbPurWhole(hbPur)) {
            hbPur.done = [];
            hbPur.packs = [];
            hbPur.mode = '';
            hbPur.q = [];
            hbPur.qi = 0;
            hbPur.at = Date.now();
        }
    }

    let hbPurSaveTimer = 0;
    let hbPurDirtySave = false;

    function hbPurSave() {
        if (hbPurSaveTimer) { clearTimeout(hbPurSaveTimer); hbPurSaveTimer = 0; }
        hbPurDirtySave = false;
        hbPur.at = Date.now();
        hbLibDirty();
        try { gmSet(HB_PUR_KEY, JSON.stringify(hbPur)); } catch (e) {}
    }

    function hbPurSaveSoon(ms) {
        hbPurDirtySave = true;
        hbLibDirty();
        if (hbPurSaveTimer) return;
        hbPurSaveTimer = setTimeout(() => {
            hbPurSaveTimer = 0;
            if (hbPurDirtySave) hbPurSave();
        }, ms || 1200);
    }

    function hbPurFlush() {
        if (hbPurDirtySave) hbPurSave();
    }

    function hbPurClear() {
        if (hbPurSaveTimer) { clearTimeout(hbPurSaveTimer); hbPurSaveTimer = 0; }
        hbPurDirtySave = false;
        hbPur = hbPurEmpty();
        hbLibDirty();
        try { gmSet(HB_PUR_KEY, ''); } catch (e) {}
    }

    function hbPurCacheText() {
        const pages = Number(hbPur.last || 0);
        const done = hbPur.done.length || 0;
        const rows = hbPur.rows.length || 0;
        if (!done && !rows) return '无缓存';
        const head = (pages && done < pages) ? done + '/' + pages : String(pages || done);
        return head + ' 页 · ' + rows + ' 个条目';
    }

    function hbPurPageNo() {
        const m = /[?&]page=(\d+)/.exec(location.search);
        return m ? (parseInt(m[1], 10) || 1) : 1;
    }

    function hbPurLastPage(root) {
        const scope = root || document;
        let max = 1;
        for (const a of Array.from(scope.querySelectorAll('a[href*="/home/library?page="]'))) {
            const m = /[?&]page=(\d+)/.exec(a.getAttribute('href') || '');
            if (m) max = Math.max(max, parseInt(m[1], 10) || 1);
        }
        return max;
    }

    function hbPurIsList() {
        return SITE.id === 'humble' && hbNewSite() && /^\/home\/library\/?$/.test(location.pathname);
    }

    function hbWaitVisible() {
        if (!document.hidden) return Promise.resolve();
        setStatus('已暂停，切回本页继续');
        return new Promise((resolve) => {
            const on = () => {
                if (document.hidden) return;
                document.removeEventListener('visibilitychange', on);
                resolve();
            };
            document.addEventListener('visibilitychange', on);
        });
    }

    function hbPurMerge(dst, src) {
        if (!dst || !src) return dst;
        if (!dst.key && src.key) dst.key = src.key;
        if (src.park && !src.key && !dst.key
            && (!dst.park || (dst.park === 'claim' && (src.park === 'redeemed' || src.park === 'gone')))) {
            dst.park = src.park;
            dst.note = src.note || HB_PARK_NOTE[src.park] || '';
            dst.redeemable = false;
        }
        if (!dst.pack && src.pack) dst.pack = src.pack;
        if ((!dst.bundle || dst.bundle === '未分组') && src.bundle) dst.bundle = src.bundle;
        if (src.pack) {
            if (src.path) dst.path = src.path;
        } else if (!dst.path && src.path) {
            dst.path = src.path;
        }
        if (!dst.reveal && src.reveal) dst.reveal = src.reveal;
        if (!dst.plat && src.plat) dst.plat = src.plat;
        if (src.redeemable && !dst.note) dst.redeemable = true;
        if (!dst.key && src.note === HB_NOKEY_NOTE) {
            dst.note = HB_NOKEY_NOTE;
            dst.redeemable = true;
        } else if (dst.note === HB_NOKEY_NOTE
            && (src.key || HB_CONTENT_RE.test(String(src.path || '')))) {
            dst.note = '';
            dst.redeemable = true;
        }
        if (!dst.key && src.note === HB_EXPIRED_NOTE) {
            dst.note = HB_EXPIRED_NOTE;
            dst.redeemable = false;
        } else if (dst.note === HB_EXPIRED_NOTE
            && (src.key || HB_CONTENT_RE.test(String(src.path || '')))) {
            dst.note = '';
            dst.redeemable = true;
        }
        return dst;
    }

    function hbPurAdd(items) {
        const idx = {};
        for (let i = 0; i < hbPur.rows.length; i++) idx[hbPur.rows[i].id] = i;
        let n = 0;
        for (const it of items) {
            const at = idx[it.id];
            if (at === undefined) {
                idx[it.id] = hbPur.rows.length;
                hbPur.rows.push(it);
                n++;
                continue;
            }
            hbPurMerge(hbPur.rows[at], it);
        }
        hbLibDirty();
        return n;
    }

    const hbPurParked = () => hbPur.rows.filter((r) => !!r.park).length;
    const hbPurNeeds = (r) => !HB_KEY_RE.test(String(r.key || ''))
        && (r.redeemable !== false || r.park === 'claim');
    const hbPurDone = (r) => HB_KEY_RE.test(String(r.key || ''))
        || (r.redeemable === false && r.park !== 'claim');

    const pickName = (p) => String((p && typeof p === 'object') ? p.n : (p || ''));
    const pickPlat = (p) => String((p && typeof p === 'object') ? (p.p || '') : '');

    function hbPurPicked() {
        if (!hbPur.pick.length) return [];
        const all = {};
        const byPlat = {};
        for (const p of hbPur.pick) {
            const n = pickName(p);
            const pl = pickPlat(p);
            if (!n) continue;
            if (pl) (byPlat[n] || (byPlat[n] = {}))[pl] = 1;
            else all[n] = 1;
        }
        return hbPur.rows.filter((r) => {
            const n = r.bundle || '未分组';
            if (all[n]) return true;
            return !!(byPlat[n] && byPlat[n][hbPlatOfRow(r)]);
        });
    }

    function hbPurPathOf(id, forReveal) {
        const it = hbPur.rows.find((r) => r.id === id);
        if (forReveal && it && it.reveal) return it.reveal;
        if (it && it.path) return it.path;
        if (it && it.pack) return '/home/library/group/' + it.pack;
        return '/home/library/content/' + encodeURIComponent(id);
    }

    function hbContentInGroup(id, d) {
        if (!d) return '';
        const want = String(id || '').toLowerCase();
        try {
            const hit = hbItemsInDoc(d).find((x) => x.id === want);
            if (hit && HB_CONTENT_RE.test(hit.path || '')) return hit.path;
        } catch (e) {}
        const btn = hbButtonFor(want, d);
        if (btn) {
            let n = btn;
            for (let i = 0; i < 8 && n; i++) {
                const a = n.closest ? n.closest('a[href]') : null;
                if (a) {
                    const p = hbPathOf(a, d);
                    if (HB_CONTENT_RE.test(p)) return p;
                }
                n = n.parentElement;
            }
        }
        const nm = String((hbPur.rows.find((r) => r.id === want) || {}).name || '').trim();
        if (nm) {
            for (const a of Array.from(d.querySelectorAll('a[href]'))) {
                const p = hbPathOf(a, d);
                if (!HB_CONTENT_RE.test(p)) continue;
                const t = String(a.textContent || '').replace(/\s+/g, ' ').trim();
                if (t && (t.indexOf(nm) >= 0 || nm.indexOf(t) >= 0)) return p;
            }
        }
        return '';
    }

    function hbPurRowOut(r) {
        const hasKey = HB_KEY_RE.test(String(r.key || ''));
        return {
            name: r.name,
            orderId: r.id,
            orderName: r.bundle,
            key: hasKey ? r.key : '',
            type: r.type || 'steam',
            redeemable: !!r.redeemable,
            skipReason: hasKey ? '' : (r.note || (r.redeemable ? '待刮' : '不可领取')),
            raw: {
                itemId: r.id, hbNew: true, hbPur: true, href: r.path || '',
                reveal: r.reveal || '', pack: r.pack || '', park: r.park || '',
                probed: r.probed ? 1 : 0,
            },
        };
    }

    function hbPurAutoVerify() {
        if (hbPurAuto || hbPurVerifyRun || state.busy || hbPur.mode === 'reveal') return;
        if (!hbPurIsList() || !hbPurUnprobed().length) return;
        hbPurAuto = true;
        setTimeout(() => { if (hbPurUnprobed().length) hbPurVerifyClaims(); }, 1500);
    }

    function hbPurShow(pick) {
        hbPur.pick = (pick || []).slice();
        hbPurSave();
        state.rows = hbPurPicked().map(hbPurRowOut);
        state.scannedScope = state.scope;
        state.scannedRoute = routeKey(getRoute());
        renderStatus();
        renderDetail();
        hbPurAutoVerify();
    }

    const HB_SETTLE_TICKS = 12;

    function hbPurFrame() {
        if (hbPurFr && hbPurFr.isConnected) return hbPurFr;
        const fr = document.createElement('iframe');
        fr.style.cssText = 'position:fixed;left:-9999px;top:0;width:1400px;height:1600px;opacity:0;pointer-events:none;border:0';
        fr.setAttribute('aria-hidden', 'true');
        fr.setAttribute('tabindex', '-1');
        document.body.appendChild(fr);
        hbPurFr = fr;
        return fr;
    }

    function hbPurFetchPage(n) {
        if (typeof window.__ksdPurPage === 'function') {
            return Promise.resolve(window.__ksdPurPage(n))
                .then((r) => (Array.isArray(r) ? { items: r, ok: true, groups: 0, packs: [], rows: 0 } : r));
        }
        return hbPurFetchRaw(HB + '/home/library?page=' + n, 15000, false);
    }

    function hbPurFetchGroup(id, slow) {
        if (typeof window.__ksdPurGroup === 'function') {
            return Promise.resolve(window.__ksdPurGroup(id))
                .then((r) => (Array.isArray(r) ? { items: r, ok: true, groups: 0, packs: [], rows: 0, title: '' } : r));
        }
        return hbPurFetchRaw(HB + '/home/library/group/' + encodeURIComponent(id),
            slow ? 22000 : 12000, !slow, id);
    }

    function hbPurFetchRaw(url, budget, quick, pack) {
        return new Promise((resolve) => {
            const fr = hbPurFrame();
            const t0 = Date.now();
            const life = Number(budget) || 10000;
            let done = false;
            let guard = 0;
            let lastLen = 0;
            let stable = 0;
            let title = '';
            let tail = 0;
            const read = (d) => {
                let list = [];
                try {
                    list = pack ? hbPurEntsInDoc(d, pack) : hbItemsInDoc(d);
                    if (pack && !list.length) list = hbItemsInDoc(d);
                } catch (e) { list = []; }
                if (!title && d) {
                    try {
                        const h = d.querySelector('main h1') || d.querySelector('h1');
                        title = String((h && h.textContent) || '').replace(/\s+/g, ' ').trim().slice(0, 80);
                    } catch (e) {}
                }
                return list;
            };
            const stop = (items, ok, packs, cards) => {
                if (done) return;
                done = true;
                clearTimeout(guard);
                fr.onload = null;
                hbPurFrUrl = '';
                try { fr.src = 'about:blank'; } catch (e) {}
                const list = items || [];
                const pk = packs || [];
                resolve({
                    items: list, ok: !!ok, groups: pk.length, packs: pk, packCards: cards || [],
                    rows: list.length + pk.length, title: title, last: tail,
                });
            };
            const tick = () => {
                if (done) return;
                let items = [];
                let pk = [];
                let cards = [];
                let d = null;
                try {
                    d = fr.contentDocument;
                    items = read(d);
                    cards = hbGroupCardsInDoc(d);
                    pk = cards.map((x) => x.id);
                    if (!pack) {
                        const n = hbPurLastPage(d);
                        if (n > tail) tail = n;
                    }
                } catch (e) { items = []; pk = []; cards = []; d = null; }
                stable = (items.length && items.length === lastLen) ? stable + 1 : 0;
                lastLen = items.length;
                if (items.length && ((items.length >= 5 && stable >= 2) || stable >= HB_SETTLE_TICKS)) {
                    return stop(items, true, pk, cards);
                }
                let ready = false;
                try {
                    ready = !!(d && d.readyState === 'complete' && d.body && d.body.textContent.trim().length > 200);
                } catch (e) { ready = false; }
                if (!items.length && quick && ready && Date.now() - t0 > 3500) return stop([], false, pk, cards);
                if (!document.hidden && Date.now() - t0 > life) return stop(items, false, pk, cards);
                setTimeout(tick, 250);
            };
            const guardTick = () => {
                if (done) return;
                if (document.hidden && Date.now() - t0 < 30000) { guard = setTimeout(guardTick, 5000); return; }
                stop([], false, []);
            };
            guard = setTimeout(guardTick, life + 3000);
            fr.onload = () => setTimeout(tick, 150);
            fr.src = url;
        });
    }

    async function hbPurReadPage(p, last) {
        const r = await hbPurFetchPage(p);
        if (!r || !r.ok || !r.items.length) return r;
        const want = hbNewSite() ? hbLibPageSize() : 5;
        if (!r.rows || r.rows >= want || p >= last) return r;
        const again = await hbPurFetchPage(p);
        if (again && again.ok && again.items.length && again.rows > r.rows) return again;
        return r;
    }

    function hbKeyishNode(n) {
        let el = n && n.parentElement;
        for (let i = 0; i < 3 && el; i++) {
            const tag = String(el.tagName || '').toUpperCase();
            if (tag === 'CODE' || tag === 'INPUT' || tag === 'TEXTAREA') return true;
            const meta = String(el.className || '') + ' ' + String(el.id || '');
            if (/key|code|copy|token|redeem/i.test(meta)) return true;
            const t = String(el.textContent || '').replace(/\s+/g, ' ').trim();
            if (t.length <= 80 && /复制|copy/i.test(t)) return true;
            el = el.parentElement;
        }
        return false;
    }

    function hbKeyNear(el) {
        let n = el;
        for (let i = 0; i < 6 && n; i++) {
            const t = String(n.textContent || '').replace(/\s+/g, ' ').trim();
            if (t.length > 400) break;
            const hits = [];
            for (const tok of t.split(/[\s:：·|]+/)) {
                if (HB_KEY_RE.test(tok) && hits.indexOf(tok) < 0) hits.push(tok);
            }
            if (hits.length === 1) return hits[0];
            if (hits.length > 1) return '';
            n = n.parentElement;
        }
        return '';
    }

    function hbKeysInDom(root) {
        const d = root || document;
        const out = [];
        const push = (v) => {
            const s = String(v || '').trim();
            if (HB_KEY_RE.test(s) && out.indexOf(s) < 0) out.push(s);
        };
        try {
            for (const el of Array.from(d.querySelectorAll('input,textarea'))) push(el.value);
        } catch (e) {}
        const cand = /(?<![A-Za-z0-9])(?:[A-Za-z0-9]{4,6}(?:-[A-Za-z0-9]{4,6}){2,4}|(?=[A-Z0-9]*[A-Z])(?=[A-Z0-9]*\d)[A-Z0-9]{12,24})(?![A-Za-z0-9])/g;
        let nodes = [];
        try {
            const w = d.createTreeWalker(d.body || d.documentElement, 4, null);
            while (w.nextNode()) nodes.push(w.currentNode);
        } catch (e) { nodes = []; }
        for (const n of nodes) {
            const p = n.parentElement;
            if (!p) continue;
            const tag = String(p.tagName || '').toUpperCase();
            if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
            const t = String(n.nodeValue || '').replace(/\s+/g, ' ').trim();
            if (!t || t.length > 60) continue;
            const hits = t.match(cand) || [];
            if (hits.length !== 1) continue;
            const rest = t.replace(hits[0], '').replace(/[\s:：#\-]/g, '');
            if (rest.length > 24) continue;
            if (hits[0].indexOf('-') < 0 && /^[0-9A-Fa-f]{12,24}$/.test(hits[0])
                && !hbKeyishNode(n)) continue;
            push(hits[0]);
        }
        return out;
    }

    function hbVisibleText(root) {
        const d = root || document;
        const body = d && d.body;
        if (!body) return '';
        let out = '';
        const walk = (node) => {
            for (let n = node.firstChild; n; n = n.nextSibling) {
                if (n.nodeType === 3) { out += String(n.nodeValue || '') + ' '; continue; }
                if (n.nodeType !== 1) continue;
                const tag = String(n.tagName || '').toUpperCase();
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEMPLATE') continue;
                walk(n);
            }
        };
        walk(body);
        return out.replace(/\s+/g, ' ').trim();
    }

    function hbRegionHit(d) {
        const t = hbVisibleText(d);
        const m = t.match(HB_REGION_RE);
        if (!m) return '';
        return t.slice(Math.max(0, m.index - 24), m.index + 40);
    }

    function hbNoKeyHit(d) {
        const t = hbVisibleText(d);
        const m = t.match(HB_NOKEY_RE);
        if (!m) return '';
        return t.slice(Math.max(0, m.index - 24), m.index + 40);
    }

    function hbExpiredHit(d) {
        const t = hbVisibleText(d);
        const m = t.match(HB_EXPIRED_RE);
        if (!m) return '';
        return t.slice(Math.max(0, m.index - 24), m.index + 40);
    }

    function hbRegionBlocked(d) {
        if (hbNoKeyHit(d)) return false;
        return !!hbRegionHit(d);
    }

    function hbPageState(d) {
        const t = hbVisibleText(d);
        if (!t) return '';
        if (/No Content|This page could not be found|页面不存在/i.test(t)) return 'gone';
        if (HB_REDEEMED_RE.test(t)) return 'redeemed';
        return '';
    }

    function hbStuckState(d, path) {
        if (!path || !HB_CONTENT_RE.test(path)) return null;
        const seen = hbKeysInDom(d)[0];
        if (seen) return { key: seen };
        const noKey = hbNoKeyHit(d);
        if (noKey) return { nokey: noKey };
        const expired = hbExpiredHit(d);
        if (expired) return { expired: expired };
        if (hbRegionBlocked(d)) return { region: true };
        const st = hbPageState(d);
        if (st === 'gone') return { gone: true };
        if (st === 'redeemed') return { redeemed: true };
        return null;
    }

    function hbProbeDone(r) {
        return !!r.probed && Number(r.probeRev || 0) >= HB_PROBE_REV;
    }

    function hbNameBox(d, nm) {
        const want = String(nm || '').replace(/\s+/g, ' ').trim().toLowerCase();
        if (!want || !d || !d.body) return null;
        let walker = null;
        try { walker = d.createTreeWalker(d.body, 4); } catch (e) { return null; }
        let node = walker.nextNode();
        let guard = 0;
        let best = null;
        let bestLen = 1e9;
        while (node && guard++ < 4000) {
            const t = String(node.nodeValue || '').replace(/\s+/g, ' ').trim().toLowerCase();
            if (t && t.length <= want.length + 10 && t.indexOf(want) >= 0) {
                let el = node.parentElement;
                for (let i = 0; i < 6 && el; i++) {
                    const cnt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
                    if (cnt.length > 900) break;
                    const btns = el.querySelectorAll ? Array.from(el.querySelectorAll('button')) : [];
                    const mark = HB_REDEEMED_RE.test(cnt) || /No Content/i.test(cnt)
                        || btns.some(hbCardBtn);
                    if (mark) {
                        if (cnt.length < bestLen) { bestLen = cnt.length; best = el; }
                        break;
                    }
                    el = el.parentElement;
                }
            }
            node = walker.nextNode();
        }
        return best;
    }

    function hbItemStateIn(d, id, nm) {
        if (!d || !d.body) return '';
        if (hbButtonFor(id, d)) return 'claim';
        const box = hbNameBox(d, nm);
        if (!box) return '';
        const t = String(box.textContent || '').replace(/\s+/g, ' ');
        if (/No Content/i.test(t)) return 'gone';
        if (HB_REDEEMED_RE.test(t)) return 'redeemed';
        return 'claim';
    }

    function hbFrameLoad(fr, url, ms) {
        return new Promise((resolve) => {
            let done = false;
            const fin = (ok) => {
                if (done) return;
                done = true;
                fr.onload = null;
                resolve(!!ok);
            };
            const t0 = Date.now();
            fr.onload = () => fin(true);
            try { fr.src = url; } catch (e) { fin(false); return; }
            const tick = () => {
                if (done) return;
                if (Date.now() - t0 > (ms || 15000)) return fin(false);
                setTimeout(tick, 200);
            };
            tick();
        });
    }

    async function hbPurRevealOne(id) {
        const row = hbPur.rows.find((r) => r.id === id);
        if (row && !row.key && row.note === HB_NOKEY_NOTE) {
            log('缺Key：列表已提示暂时不可用');
            const err = new Error('该条目暂时缺 Key');
            err.nokey = true;
            throw err;
        }
        if (row && !row.key && row.note === HB_EXPIRED_NOTE) {
            const err = new Error('该条目密钥已过期');
            err.expired = true;
            throw err;
        }
        let btn = hbButtonFor(id);
        if (!btn) {
            btn = Array.from(document.querySelectorAll('button'))
                .filter((b) => hbCardBtn(b))
                .find((b) => /兑换|Reveal|Redeem|Claim|获取|领取/i.test(String(b.textContent || ''))) || null;
        }
        if (!btn) {
            const stuck = hbStuckState(document, location.pathname);
            if (stuck && stuck.key) return stuck.key;
            if (stuck && stuck.nokey) {
                log('缺Key：' + stuck.nokey);
                const err = new Error('该条目暂时缺 Key');
                err.nokey = true;
                throw err;
            }
            if (stuck && stuck.expired) {
                const err = new Error('该条目密钥已过期');
                err.expired = true;
                throw err;
            }
            if (stuck && stuck.region) {
                log('地区判定：' + hbRegionHit(document));
                const err = new Error('该条目所在地区不可用');
                err.region = true;
                throw err;
            }
            if (stuck && stuck.redeemed) {
                const err = new Error('该条目已兑换');
                err.redeemed = true;
                throw err;
            }
            throw new Error('页面上找不到兑换按钮');
        }
        const already = hbKeyFromProps(btn) || (hbKeysInDom()[0] || '');
        if (already) return already;
        const noKey = hbNoKeyHit(document);
        if (noKey) {
            log('缺Key：' + noKey);
            const err = new Error('该条目暂时缺 Key');
            err.nokey = true;
            throw err;
        }
        if (hbExpiredHit(document)) {
            const err = new Error('该条目密钥已过期');
            err.expired = true;
            throw err;
        }
        const before = hbKeysInDom().join(',');
        btn.click();
        let end = Date.now() + 6000;
        while (Date.now() < end) {
            const k = hbKeyFromProps(btn) || hbKeyFromProps(hbButtonFor(id));
            if (k) return k;
            const fresh = hbKeysInDom().find((x) => before.indexOf(x) < 0);
            if (fresh) return fresh;
            const nk = hbNoKeyHit(document);
            if (nk) {
                log('缺Key：' + nk);
                const err = new Error('该条目暂时缺 Key');
                err.nokey = true;
                throw err;
            }
            await sleep(400);
        }
        if (hbClickConfirm(document)) {
            end = Date.now() + 19000;
            while (Date.now() < end) {
                const k = hbKeyFromProps(btn) || hbKeyFromProps(hbButtonFor(id));
                if (k) return k;
                await sleep(400);
            }
        }
        return '';
    }

    async function hbPurRevealInFrame(id, force) {
        const row = hbPur.rows.find((r) => r.id === id);
        if (!force && row && !row.key && row.note === HB_NOKEY_NOTE) {
            log('缺Key：列表已提示暂时不可用');
            const err = new Error('该条目暂时缺 Key');
            err.nokey = true;
            throw err;
        }
        if (!force && row && !row.key && row.note === HB_EXPIRED_NOTE) {
            const err = new Error('该条目密钥已过期');
            err.expired = true;
            throw err;
        }
        if (typeof window.__ksdPurReveal === 'function') {
            return await window.__ksdPurReveal(id);
        }
        const fr = hbPurFrame();
        const doc = () => { try { return fr.contentDocument; } catch (e) { return null; } };
        const open = async (path) => {
            const url = HB + path;
            if (hbPurFrUrl === url) return;
            hbPurFrUrl = '';
            await hbFrameLoad(fr, url, 15000);
            hbPurFrUrl = url;
        };
        let path = hbPurPathOf(id, true);
        await open(path);
        if (HB_GROUP_RE.test(path)) {
            await hbWaitFor(() => {
                const d = doc();
                if (!d) return false;
                return !!hbButtonFor(id, d) || hbItemsInDoc(d).length > 0
                    || d.querySelectorAll('a[href*="/home/library/content/"]').length > 0;
            }, 12000);
            const next = hbContentInGroup(id, doc());
            if (next) {
                path = next;
                await open(path);
            }
        }
        let ready = false;
        try {
            ready = await hbWaitFor(() => {
                const d = doc();
                return !!(d && (hbButtonFor(id, d) || hbKeysInDom(d).length
                    || hbNoKeyHit(d) || hbExpiredHit(d)));
            }, 15000);
        } catch (e) { ready = false; }
        if (!ready) {
            const stuck = hbStuckState(doc(), path);
            if (stuck && stuck.key) return stuck.key;
            if (stuck && stuck.nokey) {
                log('缺Key：' + stuck.nokey);
                const err = new Error('该条目暂时缺 Key');
                err.nokey = true;
                throw err;
            }
            if (stuck && stuck.expired) {
                const err = new Error('该条目密钥已过期');
                err.expired = true;
                throw err;
            }
            if (stuck && stuck.region) {
                log('地区判定：' + hbRegionHit(doc()));
                const err = new Error('该条目所在地区不可用');
                err.region = true;
                throw err;
            }
            if (stuck && (stuck.gone || stuck.redeemed)) {
                const err = new Error(stuck.gone ? '页面无内容' : '该条目已兑换');
                if (stuck.gone) err.gone = true;
                else err.redeemed = true;
                throw err;
            }
            let cards = 0;
            try { cards = Array.from(doc().querySelectorAll('button')).filter(hbCardBtn).length; } catch (e) { cards = 0; }
            const err = new Error(cards ? '该条目没有兑换按钮' : '后台页面没有加载出来');
            err.noPage = !cards;
            throw err;
        }
        let btn = hbButtonFor(id, doc());
        const already = hbKeyFromProps(btn) || (hbKeysInDom(doc())[0] || '');
        if (already) return already;
        const noKey = hbNoKeyHit(doc());
        if (noKey) {
            log('缺Key：' + noKey);
            const err = new Error('该条目暂时缺 Key');
            err.nokey = true;
            throw err;
        }
        if (hbExpiredHit(doc())) {
            const err = new Error('该条目密钥已过期');
            err.expired = true;
            throw err;
        }
        if (!/兑换|Reveal|Redeem|Claim|获取|领取/i.test(String((btn && btn.textContent) || ''))) {
            const stateOf = hbPageState(doc());
            if (stateOf === 'redeemed') {
                const err = new Error('该条目已兑换');
                err.redeemed = true;
                throw err;
            }
            if (HB_CONTENT_RE.test(path) && hbRegionBlocked(doc())) {
                log('地区判定：' + hbRegionHit(doc()));
                const err = new Error('该条目所在地区不可用');
                err.region = true;
                throw err;
            }
            throw new Error('该条目没有兑换按钮');
        }
        btn.click();
        const t0 = Date.now();
        let asked = false;
        while (Date.now() - t0 < 20000) {
            const k = hbKeyFromProps(hbButtonFor(id, doc()));
            if (k) return k;
            const nk = hbNoKeyHit(doc());
            if (nk) {
                log('缺Key：' + nk);
                const err = new Error('该条目暂时缺 Key');
                err.nokey = true;
                throw err;
            }
            if (!asked && Date.now() - t0 > 6000) { asked = true; hbClickConfirm(doc()); }
            await sleep(400);
        }
        throw new Error('兑换后没有取到 Key');
    }

    function hbPurMark(id, key) {
        if (!Array.isArray(state.freshRows)) state.freshRows = [];
        const row = hbPur.rows.find((r) => r.id === id);
        if (key) {
            if (row) { row.key = key; row.park = ''; row.note = ''; }
            const shown = state.rows.filter((r) => r.orderId === id);
            const seen = new Set(state.freshRows.map(rowKey));
            for (const r of shown) {
                r.key = key;
                if (r.skipReason === HB_REGION_NOTE || r.skipReason === HB_NOKEY_NOTE
                    || r.skipReason === HB_EXPIRED_NOTE) r.skipReason = '';
                if (seen.has(rowKey(r))) continue;
                seen.add(rowKey(r));
                state.freshRows.push(r);
            }
            hbPur.ok = Number(hbPur.ok || 0) + 1;
        } else {
            hbPur.bad = Number(hbPur.bad || 0) + 1;
        }
        hbLibDirty();
    }

    function hbPurNoRegion(id) {
        const row = hbPur.rows.find((r) => r.id === id);
        if (row) { row.redeemable = false; row.note = HB_REGION_NOTE; }
        for (const r of state.rows) {
            if (r.orderId !== id) continue;
            r.redeemable = false;
            r.skipReason = HB_REGION_NOTE;
        }
        hbPur.bad = Number(hbPur.bad || 0) + 1;
        hbPurSave();
    }

    function hbPurNoKey(id) {
        const row = hbPur.rows.find((r) => r.id === id);
        if (row) { row.redeemable = true; row.note = HB_NOKEY_NOTE; }
        for (const r of state.rows) {
            if (r.orderId !== id) continue;
            r.redeemable = true;
            r.skipReason = HB_NOKEY_NOTE;
        }
        hbPur.bad = Number(hbPur.bad || 0) + 1;
        hbPurSave();
    }

    function hbPurExpired(id) {
        const row = hbPur.rows.find((r) => r.id === id);
        if (row) { row.redeemable = false; row.note = HB_EXPIRED_NOTE; }
        for (const r of state.rows) {
            if (r.orderId !== id) continue;
            r.redeemable = false;
            r.skipReason = HB_EXPIRED_NOTE;
        }
        hbPur.bad = Number(hbPur.bad || 0) + 1;
        hbPurSave();
    }

    function hbPurPark(id, why, quiet, rev) {
        const note = HB_PARK_NOTE[why] || '已兑换';
        const row = hbPur.rows.find((r) => r.id === id);
        if (row && !row.key) {
            row.park = why;
            row.note = note;
            row.redeemable = false;
            row.probeRev = rev || HB_PROBE_REV;
        }
        for (const r of state.rows) {
            if (r.orderId !== id) continue;
            r.redeemable = false;
            r.skipReason = note;
            if (r.raw) r.raw.park = why;
        }
        if (!quiet) hbPur.bad = Number(hbPur.bad || 0) + 1;
        hbPurSave();
    }

    async function hbPurProbeClaim(id) {
        const row = hbPur.rows.find((r) => r.id === id);
        if (!row || row.park !== 'claim') return false;
        if (typeof window.__ksdPurProbeClaim === 'function') {
            return !!(await window.__ksdPurProbeClaim(id));
        }
        const fr = hbPurFrame();
        const doc = () => { try { return fr.contentDocument; } catch (e) { return null; } };
        const at = () => { try { return String(fr.contentWindow.location.pathname || ''); } catch (e) { return ''; } };
        const open = async (p) => {
            const url = HB + p;
            const want = String(p).split('?')[0];
            if (hbPurFrUrl === url && at().replace(/\/+$/, '').toLowerCase() === want.replace(/\/+$/, '').toLowerCase()) return;
            hbPurFrUrl = '';
            await hbFrameLoad(fr, url, 20000);
            hbPurFrUrl = url;
        };
        let path = (row.reveal && HB_CONTENT_RE.test(row.reveal)) ? row.reveal
            : ((row.path && HB_CONTENT_RE.test(row.path)) ? row.path : hbPurPathOf(id, false));
        await open(path);
        try {
            if (HB_GROUP_RE.test(path)) {
                await hbWaitFor(() => {
                    const d = doc();
                    if (!d) return false;
                    return d.querySelectorAll('a[href*="/home/library/content/"]').length > 0
                        || !!hbButtonFor(id, d);
                }, 12000);
                const next = hbContentInGroup(id, doc());
                if (!next) return false;
                path = next;
                await open(path);
            }
            const nm = String(row.name || '');
            await hbWaitFor(() => {
                const d = doc();
                if (!d || !d.body) return false;
                return !!hbButtonFor(id, d) || !!hbNameBox(d, nm);
            }, 15000);
        } catch (e) {}
        const now = at().replace(/\/+$/, '');
        const want = String(path).split('?')[0].replace(/\/+$/, '');
        if (!HB_CONTENT_RE.test(now) || (want && now.toLowerCase() !== want.toLowerCase())) return false;
        const stateOf = hbItemStateIn(doc(), id, row.name);
        if (stateOf === 'redeemed' || stateOf === 'gone') {
            hbPurPark(id, stateOf, true, HB_PROBE_REV);
            return true;
        }
        return false;
    }

    function hbPurUnprobed() {
        if (!hbPur.pick.length) return [];
        return hbPurPicked().filter((r) => r.park === 'claim' && !hbProbeDone(r));
    }

    async function hbPurVerifyClaims(probe) {
        if (hbPurVerifyRun || state.busy || hbPur.mode === 'reveal') return 0;
        const todo = hbPurUnprobed();
        if (!todo.length) return 0;
        const run = typeof probe === 'function' ? probe : hbPurProbeClaim;
        hbPurVerifyRun = true;
        state.busy = true;
        let hit = 0;
        let n = 0;
        const t0 = Date.now();
        try {
            for (const it of todo) {
                if (Date.now() - t0 > 75000) break;
                const row = hbPur.rows.find((r) => r.id === it.id);
                if (!row || row.park !== 'claim' || hbProbeDone(row)) continue;
                setStatus('核对待领取 ' + (n + 1) + '/' + todo.length);
                let hitOne = false;
                try { hitOne = !!(await run(row.id)); } catch (e) {}
                if (hitOne) {
                    if (row.park === 'claim') hbPurPark(row.id, 'redeemed', true);
                    hit++;
                }
                row.probed = 1;
                row.probeRev = HB_PROBE_REV;
                hbPurSave();
                n++;
            }
        } finally {
            hbPurVerifyRun = false;
            state.busy = false;
            if (hbPur.mode !== 'reveal') {
                if (state.rows.length) hbPurShow(hbPur.pick);
            }
        }
        if (n) log('核对 ' + n + ' 个待领取：' + hit + ' 个已兑换');
        return hit;
    }

    function hbPurRevealStart() {
        const pend = state.rows.filter((r) => !r.key
            && (r.redeemable || (r.raw && r.raw.park === 'claim')));
        if (!pend.length) { log('选中的包没有待刮条目'); return false; }
        const probe = pend.filter((r) => !r.redeemable).length;
        const late = pend.filter((r) => r.skipReason === HB_NOKEY_NOTE);
        hbPur.q = pend.filter((r) => r.skipReason !== HB_NOKEY_NOTE).concat(late).map((r) => r.orderId);
        hbPur.qi = 0;
        hbPur.ok = 0;
        hbPur.bad = 0;
        hbPur.frm = 1;
        state.freshRows = [];
        hbPur.back = location.pathname + location.search;
        hbPur.mode = 'reveal';
        hbPurSave();
        log('开始刮 ' + (hbPur.q.length - probe - late.length) + ' 个条目'
            + (probe ? '，核对 ' + probe + ' 个待领取' : '')
            + (late.length ? '，复查上次缺 Key 的 ' + late.length + ' 个' : ''));
        return true;
    }

    function hbPurNavGo() {
        if (hbPur.qi >= hbPur.q.length) { hbPurFinish(); return; }
        const id = hbPur.q[hbPur.qi];
        const path = hbPurPathOf(id, true);
        if (!HB_CONTENT_RE.test(path)) {
            log('找不到条目页：' + (hbPur.qi + 1) + '/' + hbPur.q.length);
            hbPurMark(id, '');
            hbPur.qi++;
            hbPurSave();
            if (hbPur.qi >= hbPur.q.length) { hbPurFinish(); return; }
            setTimeout(hbPurNavGo, 400);
            return;
        }
        hbPur.mode = 'reveal';
        hbPurSave();
        location.href = HB + path;
    }

    function hbPurFinish() {
        const total = hbPur.q.length;
        const ok = Number(hbPur.ok || 0);
        const bad = Number(hbPur.bad || 0);
        hbPur.mode = '';
        hbPur.q = [];
        hbPur.qi = 0;
        hbPur.ok = 0;
        hbPur.bad = 0;
        hbPurSave();
        try { if (hbPurFr) hbPurFr.src = 'about:blank'; } catch (e) {}
        hbPurFrUrl = '';
        hbPurShow(hbPur.pick);
        log('刮完 ' + total + ' 个：成功 ' + ok + (bad ? '，失败 ' + bad : ''));
        if (state.freshRows.length) afterCollect();
    }

    async function hbPurRevealRun() {
        if (hbPurRun || hbPur.mode !== 'reveal') return;
        if (!hbPur.q.length) { hbPurFinish(); return; }
        hbPurRun = true;
        hbPurAbort = false;
        state.busy = true;
        try {
            if (hbPur.frm === 0) { hbPurNavGo(); return; }
            let noPageN = 0;
            while (hbPur.qi < hbPur.q.length) {
                if (hbPurAbort) { log('已停止：刮完 ' + hbPur.qi + '/' + hbPur.q.length); break; }
                const id = hbPur.q[hbPur.qi];
                const known = hbPur.rows.find((r) => r.id === id) || null;
                const isClaim = !!(known && known.park === 'claim');
                setStatus((isClaim ? '核对 ' : '刮 Key ') + (hbPur.qi + 1) + '/' + hbPur.q.length);
                let key = '';
                let skipped = false;
                let probed = false;
                let errMsg = '';
                try {
                    if (isClaim) {
                        probed = true;
                        skipped = await hbPurProbeClaim(id);
                        if (skipped) log('已兑换或页面无内容：' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                    } else {
                        key = await hbPurRevealInFrame(id,
                            !!(known && !known.key && known.note === HB_NOKEY_NOTE));
                    }
                } catch (e) {
                    if (e.nokey) {
                        hbPurNoKey(id);
                        skipped = true;
                        libHit(id, 'nokey');
                        log('仍缺 Key ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                    } else if (e.expired) {
                        hbPurExpired(id);
                        skipped = true;
                        libHit(id, 'fail', '已过期');
                        log('已过期，跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                    } else if (e.region) {
                        hbPurNoRegion(id);
                        skipped = true;
                        libHit(id, 'fail', '地区不可用');
                        log('地区不可用，跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                    } else if (e.redeemed || e.gone) {
                        hbPurPark(id, e.gone ? 'gone' : 'redeemed');
                        skipped = true;
                        libHit(id, 'skip');
                        log('跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length + '：' + (e.gone ? '页面无内容' : '已兑换'));
                    } else {
                        errMsg = e.message;
                        log('刮取失败：' + (hbPur.qi + 1) + '/' + hbPur.q.length + ' · ' + e.message);
                        noPageN = e.noPage ? noPageN + 1 : 0;
                        if (noPageN >= 2) {
                            hbPur.frm = 0;
                            hbPurSave();
                            log('后台页面打不开，改为逐条跳转');
                            hbPurNavGo();
                            return;
                        }
                    }
                }
                if (!skipped && !probed) {
                    hbPurMark(id, key);
                    libHit(id, key ? 'ok' : 'fail', key ? '' : (errMsg || '未读到 Key'));
                } else if (probed) {
                    libHit(id, skipped ? 'skip' : 'ok');
                }
                hbPur.qi++;
                hbPurSave();
                renderStatus();
                renderDetail();
                if (hbPur.qi < hbPur.q.length) await sleep(600);
            }
            hbPurFinish();
        } finally {
            state.busy = false;
            hbPurRun = false;
            renderStatus();
            renderDetail();
        }
    }

    async function hbPurResumeReveal() {
        if (hbPur.mode !== 'reveal' || hbPur.frm !== 0 || hbPurBusy) return;
        const here = location.pathname;
        if (!HB_CONTENT_RE.test(here)) return;
        const id = hbPur.q[hbPur.qi];
        if (!id) return;
        const target = hbPurPathOf(id, true);
        if (target && here !== target) return;

        hbPurBusy = true;
        state.busy = true;
        try {
            setStatus('刮 Key ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
            await hbWaitFor(() => hbEntitlements().length > 0, 15000);
            let key = '';
            let missed = false;
            const isClaim = !!hbPur.rows.find((r) => r.id === id && r.park === 'claim');
            try {
                if (isClaim) {
                    await sleep(800);
                    const st = hbPageState(document);
                    if (st === 'redeemed' || st === 'gone') {
                        hbPurPark(id, st, true);
                        log('跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length + '：'
                            + (st === 'gone' ? '页面无内容' : '已兑换'));
                    } else {
                        log('待领取：' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                    }
                    missed = true;
                } else {
                    key = await hbPurRevealOne(id);
                    if (!key) throw new Error('兑换后没有取到 Key');
                }
            } catch (e) {
                if (e.nokey) {
                    hbPurNoKey(id);
                    missed = true;
                    log('缺Key，跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                } else if (e.expired) {
                    hbPurExpired(id);
                    missed = true;
                    log('已过期，跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                } else if (e.region) {
                    hbPurNoRegion(id);
                    missed = true;
                    log('地区不可用，跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length);
                } else if (e.redeemed) {
                    hbPurPark(id, 'redeemed');
                    missed = true;
                    log('跳过 ' + (hbPur.qi + 1) + '/' + hbPur.q.length + '：已兑换');
                } else {
                    log('刮取失败：' + (hbPur.qi + 1) + '/' + hbPur.q.length + ' · ' + e.message);
                }
            }
            if (!missed) hbPurMark(id, key);
            hbPur.qi++;
            hbPurSave();
            if (hbPur.qi < hbPur.q.length) {
                await sleep(CONFIG.humbleRedeemDelay);
                hbPurNavGo();
                return;
            }
            const back = hbPur.back || '/home/library';
            hbPurFinish();
            location.href = HB + back;
        } finally {
            state.busy = false;
            hbPurBusy = false;
        }
    }

    async function hbPurResume() {
        if (hbPur.mode === 'reveal') {
            if (hbPur.frm === 0 && HB_CONTENT_RE.test(location.pathname)) { await hbPurResumeReveal(); return; }
            setStatus('已中断刮取：' + hbPur.qi + '/' + hbPur.q.length + ' · 点「一键刮Key」继续');
            return;
        }
        if (!hbPurIsList()) return;
        if (hbPur.needFull && hbPur.rows.length) { setStatus('缓存待重建 · 点「扫描」'); return; }
        if (hbPur.jump) { hbPur.jump = 0; hbPurSave(); }
        if (hbPur.done.length > 0 && hbPur.last > 0) {
            if (hbPur.last > 0 && hbPur.done.length >= hbPur.last) {
                hbPur.mode = '';
                hbPurSave();
                if (hbPur.needFull) { setStatus('缓存待重建 · 点「扫描」'); return; }
                const left = hbPur.packs.length ? ' · ' + hbPur.packs.length + ' 个包待展开' : '';
                setStatus('上次已收集 ' + hbPur.last + ' 页 · ' + hbPur.rows.length + ' 个条目'
                    + left + ' · 点「扫描」更新');
            } else {
                setStatus('已中断：' + hbPur.done.length + '/' + (hbPur.last || 0) + ' 页 · 点「扫描」继续');
            }
            return;
        }
        if (hbPur.pick.length && !state.rows.length) hbPurShow(hbPur.pick);
    }

    const HUMBLE = {
        id: 'humble',
        dom: false,
        api: {
            list: HB + '/api/v1/user/order',
            detail: (id) => HB + '/api/v1/order/' + encodeURIComponent(id) + '?all_tpkds=true',
            choose: HB + '/humbler/choosecontent',
            redeem: HB + '/humbler/redeemkey',
        },
        redeemDelay: () => CONFIG.humbleRedeemDelay,

        getRoute() {
            const p = location.pathname.replace(/\/+$/, '') || '/';
            const hit = HB_CONTENT_RE.exec(p);
            if (hit) return { type: 'detail', orderId: hit[1], kind: 'content' };
            const bun = HB_BUNDLE_RE.exec(p);
            if (bun) return { type: 'detail', orderId: bun[1], kind: 'bundle' };
            if (hbNewSite()) {
                if (p === '/home/library') return { type: 'list' };
                const g = HB_GROUP_RE.exec(p);
                if (g) return { type: 'group', orderId: g[1], kind: 'group' };
                return { type: 'other' };
            }
            if (/^\/home\/(keys|library|purchases)$/.test(p)) return { type: 'list' };
            if (p === '/download' || p === '/downloads') {
                const key = new URLSearchParams(location.search).get('key') || '';
                if (key) return { type: 'detail', orderId: key };
            }
            return { type: 'other' };
        },

        routeUiKey(route) {
            if (route.type === 'detail') return 'detail:' + route.orderId;
            return route.type + ':' + location.pathname;
        },

        routeKey(route) {
            return route.type === 'detail' ? ('detail:' + route.orderId) : ('list:' + location.pathname);
        },

        showScope: () => false,
        defaultScope: (route) => (route.type === 'detail' ? 'page' : 'all'),

        readRows(route) {
            if (!hbNewSite()) return null;
            return hbReadRows(route);
        },

        onAuthError() { state.authMissing = true; },

        async request(url, opt) {
            const o = opt || {};
            state.authMissing = false;
            const headers = Object.assign({}, o.headers || {});
            if (o.form) {
                headers['content-type'] = 'application/x-www-form-urlencoded; charset=UTF-8';
                headers['x-requested-with'] = 'XMLHttpRequest';
                const token = humbleCsrf();
                if (token) headers['CSRF-Prevention-Token'] = token;
            }
            return sendRequest(url, { method: o.method || 'GET', body: o.form || o.body, headers: headers });
        },

        orderUrl(orderId) {
            if (hbNewSite()) return HB + '/home/library/content/' + encodeURIComponent(orderId);
            return HB + '/downloads?key=' + encodeURIComponent(orderId);
        },

        async listOrderIds() {
            const list = await apiFetch(HUMBLE.api.list);
            const arr = Array.isArray(list) ? list : (list && (list.orders || list.data)) || [];
            return arr.map((o) => (typeof o === 'string' ? o : (o && o.gamekey) || '')).filter(Boolean);
        },

        extractIdsFromDom() { return []; },

        extractRows(order) {
            const rows = [];
            const tpkd = order && order.tpkd_dict;
            const tpks = (tpkd && (tpkd.all_tpks || tpkd.chosen_tpks || tpkd.primary_tpks)) || [];
            const gamekey = (order && order.gamekey) || '';
            const prod = (order && order.product) || {};
            const orderName = String(prod.human_name || prod.machine_name || gamekey || '未命名订单');

            const chosen = new Set();
            const chosenList = (tpkd && Array.isArray(tpkd.chosen_tpks)) ? tpkd.chosen_tpks : [];
            for (const t of chosenList) {
                if (t && t.machine_name) chosen.add(String(t.machine_name));
            }
            const orderHasKey = tpks.some((t) => t && typeof t === 'object'
                && typeof t.redeemed_key_val === 'string' && t.redeemed_key_val);
            const assumedChosen = chosen.size === 0 && orderHasKey;

            for (const t of tpks) {
                if (!t || typeof t !== 'object') continue;
                const name = String(t.human_name || t.machine_name || '').trim();
                if (!name) continue;

                const cat = humbleCategory(t.machine_name);
                const noKey = HUMBLE_NO_KEY.indexOf(cat) >= 0;
                const mn = String(t.machine_name || '');
                const key = (typeof t.redeemed_key_val === 'string' && t.redeemed_key_val) ? t.redeemed_key_val : '';
                const expiredUnclaimed = !key && t.is_expired === true;

                rows.push({
                    name: name,
                    orderId: gamekey,
                    orderName: orderName,
                    key: key,
                    type: cat,
                    redeemable: !noKey && !expiredUnclaimed,
                    skipReason: noKey ? ('无 Key（' + cat + '）') : (expiredUnclaimed ? '已过期' : ''),
                    raw: {
                        gamekey: gamekey,
                        machineName: mn,
                        keyindex: (t.keyindex !== undefined && t.keyindex !== null) ? t.keyindex : t.key_index,
                        choice: cat === 'choice',
                        chosen: chosen.has(mn) || (assumedChosen && cat === 'choice'),
                        exclusive: t.exclusive_countries,
                        disallowed: t.disallowed_countries,
                    },
                });
            }
            return rows;
        },

        async redeemRow(row) {
            if (hbNewSite()) return hbRevealRow(row);
            const raw = row.raw || {};
            if (raw.choice && !raw.chosen) await humbleChooseContent(raw.gamekey, raw.machineName);
            const resp = await apiFetch(HUMBLE.api.redeem, {
                method: 'POST',
                form: formEncode([
                    ['keytype', raw.machineName],
                    ['key', raw.gamekey],
                    ['keyindex', String(raw.keyindex)],
                ]),
            });
            const key = humblePickKey(resp);
            if (looksLikeKey(key)) return String(key).trim();
            throw new Error(redeemFailReason(resp));
        },
    };

    const HUMBLE_INPUT_SEL = 'input.key-input-field,input[aria-label*="key" i],input[name="key"]';
    const HUMBLE_REVEAL_TEXT = /reveal|redeem|get (?:your )?key|显示|兑换|获取/i;
    const HUMBLE_KEY_TOKEN_RE = /[A-Z0-9]{4,5}(?:-[A-Z0-9]{4,5}){2,4}/;

    function humbleRowFor(el, rows, useIndex, index) {
        const text = String(el.textContent || '').replace(/\s+/g, ' ');
        let best = null;
        for (const r of rows) {
            const n = String(r.name || '').replace(/\s+/g, ' ').trim();
            if (n && text.indexOf(n) >= 0 && (!best || n.length > best.len)) best = { row: r, len: n.length };
        }
        if (best) return best.row;
        return useIndex ? (rows[index] || null) : null;
    }

    function humbleKeyPairs() {
        if (getRoute().type !== 'detail') return [];
        if (!state.rows.length || !state.rows.some((r) => r.key)) return [];
        const nodes = Array.from(document.querySelectorAll('.key-redeemer'));
        if (!nodes.length) return [];
        let named = 0;
        for (const el of nodes) {
            const t = String(el.textContent || '').replace(/\s+/g, ' ');
            if (state.rows.some((r) => { const n = String(r.name || '').trim(); return n && t.indexOf(n) >= 0; })) named++;
        }
        const useIndex = named === 0 && nodes.length === state.rows.length;
        const pairs = [];
        for (let i = 0; i < nodes.length; i++) {
            const row = humbleRowFor(nodes[i], state.rows, useIndex, i);
            if (row && row.key) pairs.push({ el: nodes[i], row: row });
        }
        return pairs;
    }

    function humbleNativeText(el) {
        let out = '';
        const walk = (n) => {
            for (let c = n.firstChild; c; c = c.nextSibling) {
                if (c.nodeType === 3) { out += c.nodeValue || ''; continue; }
                if (c.nodeType === 1 && !(c.classList && c.classList.contains('ksd-keylive'))) walk(c);
            }
        };
        walk(el);
        return out.replace(/\s+/g, '');
    }

    function humbleSampleKeyText() {
        for (const n of Array.from(document.querySelectorAll('.key-redeemer *'))) {
            if (n.children.length || n.closest('.ksd-keylive')) continue;
            if (!HUMBLE_KEY_TOKEN_RE.test(String(n.textContent || '').trim())) continue;
            const cs = getComputedStyle(n);
            return { font: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, spacing: cs.letterSpacing, color: cs.color };
        }
        return null;
    }

    function humbleSampleRedeemBtn() {
        const a = document.querySelector('.key-redeemer a[href*="registerkey"]');
        if (!a) return null;
        const cs = getComputedStyle(a);
        if (!cs.backgroundColor || /rgba\(0, 0, 0, 0\)/.test(cs.backgroundColor)) return null;
        return { bg: cs.backgroundColor, color: cs.color, radius: cs.borderRadius, font: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight };
    }

    function humbleKeyBox(key) {
        const ks = humbleSampleKeyText();
        const bs = humbleSampleRedeemBtn();
        const box = document.createElement('div');
        box.className = 'ksd-keylive';
        box.setAttribute('data-key', key);
        const text = document.createElement('div');
        text.className = 'ksd-keytext';
        text.textContent = key;
        text.title = '点击复制';
        text.style.cssText = 'display:block;text-align:center;padding:9px 8px;word-break:break-all;cursor:copy;'
            + 'font-family:' + ((ks && ks.font) || '"Open Sans","Segoe UI",Arial,sans-serif') + ';'
            + 'font-size:' + ((ks && ks.size) || '14px') + ';'
            + 'font-weight:' + ((ks && ks.weight) || '700') + ';'
            + 'letter-spacing:' + ((ks && ks.spacing) || '0.5px') + ';'
            + 'color:' + ((ks && ks.color) || '#78983c') + ';';
        text.addEventListener('click', () => copyToClipboard(key, '已复制 Key'));
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ksd-copy';
        btn.textContent = '复制';
        btn.style.cssText = 'display:block;width:100%;margin:0;padding:6px 10px;border:0;cursor:pointer;text-align:center;'
            + 'border-radius:' + ((bs && bs.radius) || '3px') + ';'
            + 'background:' + ((bs && bs.bg) || '#97b147') + ';'
            + 'color:' + ((bs && bs.color) || '#ffffff') + ';'
            + 'font-family:' + ((bs && bs.font) || '"Open Sans","Segoe UI",Arial,sans-serif') + ';'
            + 'font-size:' + ((bs && bs.size) || '14px') + ';'
            + 'font-weight:' + ((bs && bs.weight) || '600') + ';';
        btn.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            copyToClipboard(key, '已复制 Key');
        });
        box.appendChild(text);
        box.appendChild(btn);
        return box;
    }

    function humbleWriteKey(el, row) {
        const key = String(row.key || '').trim();
        if (!key) return;
        const input = el.querySelector(HUMBLE_INPUT_SEL);
        if (input) {
            if (input.value === key) return;
            input.value = key;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            return;
        }
        const own = el.querySelector('.ksd-keylive');
        const native = humbleNativeText(el);
        if (native.indexOf(key) >= 0 || HUMBLE_KEY_TOKEN_RE.test(native)) {
            if (own) own.remove();
            return;
        }
        if (own) {
            if (own.getAttribute('data-key') === key) return;
            own.setAttribute('data-key', key);
            own.querySelector('.ksd-keytext').textContent = key;
            return;
        }
        const host = el.querySelector('.js-keyfield, .keyfield') || el;
        for (const btn of Array.from(host.querySelectorAll('a, button'))) {
            if (HUMBLE_REVEAL_TEXT.test(String(btn.textContent || ''))) btn.style.display = 'none';
        }
        host.appendChild(humbleKeyBox(key));
    }

    function syncInlineKeys() {
        if (SITE.id !== 'humble') return;
        for (const p of humbleKeyPairs()) humbleWriteKey(p.el, p.row);
    }

    const HB_LIB_REV = 2;
    const HB_PAGE_FALLBACK = 50;
    const HB_LIB_PROBE_MAX = 5;
    const HB_LIB_NEW_MAX = 400;
    const HB_LIB_WALK_MAX = 40;
    const HB_LIB_RECHECK_MAX = 12;

    let hbLibPick = '';
    let hbLibQ = '';
    let hbLibFilter = 'all';
    let hbLibRun = false;
    let hbLibAbort = false;
    let hbLibQueueRun = false;
    let hbLibBootNeed = false;
    let hbLibOp = false;
    let libRep = null;
    let libMarks = {};
    let hbLibVer = 0;
    let hbLibIdx = null;
    let hbLibSearchRaf = 0;
    let hbLibComposing = false;

    function hbLibDirty() {
        hbLibVer++;
        hbLibIdx = null;
    }

    const hbLibGames = () => hbPur.rows.filter((r) => r.kind !== 'pack');
    const hbLibKey = (r) => HB_KEY_RE.test(String((r && r.key) || ''));
    const hbLibNeeds = (r) => !hbLibKey(r) && r.redeemable !== false
        && r.note !== HB_NOKEY_NOTE && r.park !== 'claim';
    const hbLibNoKey = (r) => !hbLibKey(r) && r.note === HB_NOKEY_NOTE;
    const hbLibTodo = (r) => hbLibNeeds(r) || hbLibNoKey(r);
    const hbLibExpired = (r) => !hbLibKey(r) && r.note === HB_EXPIRED_NOTE;
    const hbLibCounted = (r) => hbLibKey(r) || (r && r.park === 'redeemed') || hbLibExpired(r);
    const hbLibName = (r) => String((r && r.bundle) || '未分组');

    function hbLibIndex(force) {
        const rows = hbPur.rows || [];
        const packs = hbPur.packRows || [];
        if (!force && hbLibIdx && hbLibIdx.ver === hbLibVer
            && hbLibIdx.rowsRef === rows && hbLibIdx.rowsLen === rows.length
            && hbLibIdx.packsRef === packs && hbLibIdx.packsLen === packs.length) {
            return hbLibIdx;
        }
        const byId = new Map();
        const byName = new Map();
        const packOf = Object.create(null);
        for (let i = 0; i < packs.length; i++) packOf[packs[i].name] = packs[i];
        let total = 0, got = 0, need = 0, nokey = 0, expired = 0;
        for (let i = 0; i < rows.length; i++) {
            const r = rows[i];
            if (!r) continue;
            byId.set(r.id, r);
            if (r.kind === 'pack') continue;
            total++;
            const hasKey = hbLibKey(r);
            const isNoKey = !hasKey && r.note === HB_NOKEY_NOTE;
            const isExpired = !hasKey && r.note === HB_EXPIRED_NOTE;
            const isGot = hasKey || r.park === 'redeemed' || isExpired;
            const isNeed = !hasKey && r.redeemable !== false && !isNoKey && r.park !== 'claim';
            if (isGot) got++;
            if (isNeed) need++;
            if (isNoKey) nokey++;
            if (isExpired) expired++;
            const name = hbLibName(r);
            let g = byName.get(name);
            if (!g) {
                const p = packOf[name] || null;
                g = {
                    name: name, rows: [], got: 0, need: 0, nokey: 0,
                    packId: p ? p.id : '', page: p ? (p.page || 0) : 0, dd: p ? !!p.dd : false,
                };
                byName.set(name, g);
            }
            g.rows.push(r);
            if (isGot) g.got++;
            if (isNoKey) g.nokey++;
            if (isNeed) g.need++;
            if (!g.dd && g.packId && r.pack === g.packId) g.dd = true;
        }
        for (let i = 0; i < packs.length; i++) {
            const p = packs[i];
            if (byName.has(p.name)) continue;
            byName.set(p.name, {
                name: p.name, rows: [], got: 0, need: 0, nokey: 0,
                packId: p.id, page: p.page || 0, dd: !!p.dd,
            });
        }
        hbLibIdx = {
            ver: hbLibVer, rowsRef: rows, rowsLen: rows.length,
            packsRef: packs, packsLen: packs.length,
            byId: byId, byName: byName, bundles: Array.from(byName.values()),
            counts: { total: total, got: got, need: need, nokey: nokey, expired: expired },
        };
        return hbLibIdx;
    }

    function hbLibPageSize() {
        const n = Number(hbPur.pageSize || 0);
        return n > 0 ? n : HB_PAGE_FALLBACK;
    }

    function hbLibLearnPage(count, last, exact) {
        const n = Number(count) || 0;
        if (n <= 0) return false;
        if (Number(last) <= 1) return false;
        const cur = Number(hbPur.pageSize || 0);
        if (n === cur) return false;
        if (!exact && n < cur) return false;
        hbPur.pageSize = n;
        return true;
    }

    function hbLibStatus(r) {
        if (hbLibKey(r)) return r.note === HB_EXPIRED_NOTE ? '已刮 · 已过期' : '已刮';
        if (r.note) return r.note;
        if (r.park) return HB_PARK_NOTE[r.park] || '不可领取';
        if (r.redeemable === false) return '不可领取';
        return '未刮';
    }

    function hbLibTone(r) {
        if (hbLibKey(r)) return r.note === HB_EXPIRED_NOTE ? 'warn' : 'ok';
        if (hbLibNoKey(r)) return 'bad';
        if (r.park === 'redeemed') return 'ok';
        if (hbLibExpired(r) || r.park || r.redeemable === false) return 'dim';
        return 'warn';
    }

    function hbLibCounts() {
        return hbLibIndex(true).counts;
    }

    function hbLibReindex() {
        const size = hbLibPageSize();
        const one = Number(hbPur.last || 0) <= 1;
        let pos = 0;
        for (const r of hbPur.rows) {
            if (r.src === 'group') continue;
            r.pos = pos;
            r.page = one ? 1 : Math.floor(pos / size) + 1;
            pos++;
        }
        hbPur.total = pos;
        const byId = {};
        for (const r of hbPur.rows) byId[r.id] = r;
        for (const r of hbPur.rows) {
            if (r.src !== 'group') continue;
            const pk = r.pack ? byId[r.pack] : null;
            if (pk && pk.page) r.page = pk.page;
        }
    }

    function hbLibNotePacks(cards, page) {
        if (!Array.isArray(cards) || !cards.length) return;
        if (!Array.isArray(hbPur.packRows)) hbPur.packRows = [];
        const have = {};
        for (const p of hbPur.packRows) have[p.id] = p;
        for (const c of cards) {
            if (!c || !c.id) continue;
            const hit = have[c.id];
            if (hit) {
                if (c.name && !hit.name) hit.name = c.name;
                if (page && !hit.page) hit.page = page;
                continue;
            }
            const row = { id: c.id, name: c.name || ('包 ' + String(c.id).slice(0, 8)), page: page || 0 };
            hbPur.packRows.push(row);
            have[c.id] = row;
        }
    }

    function hbLibMergePage(items) {
        const byId = {};
        for (const r of hbPur.rows) byId[r.id] = r;
        for (const it of items) {
            const old = byId[it.id];
            if (!old) continue;
            hbPurMerge(old, it);
            if (it.path && !old.path) old.path = it.path;
            if (it.bundle && (!old.bundle || old.bundle === '未分组')) old.bundle = it.bundle;
            const keepParked = !old.key && !hbLibKey(it) && (old.park === 'redeemed' || old.park === 'gone');
            if (!keepParked) {
                if (it.redeemable !== undefined) old.redeemable = it.redeemable;
                if (it.note) old.note = it.note;
                else if (!old.key && !hbLibKey(it)) old.note = '';
            }
        }
    }

    async function hbLibPage(p, last) {
        if (p === 1 && hbPurIsList() && hbPurPageNo() === 1) {
            const items = hbItemsInDoc(document);
            if (items.length) {
                return { ok: true, items: items, packCards: hbGroupCardsInDoc(document), last: hbPurLastPage() };
            }
        }
        return hbPurReadPage(p, last);
    }

    async function hbLibFull(epoch) {
        const old = {};
        for (const r of hbPur.rows) old[r.id] = r;
        let last = Math.max(hbPurLastPage(), Number(hbPur.last || 0), 1);
        const rows = [];
        const seen = {};
        let pages = 0;
        let miss = 0;
        let stopped = false;
        let probes = 0;
        setStatus('重建索引 1/' + last + ' 页');
        for (let p = 1; p <= last && !hbLibAbort; p++) {
            if (epoch !== routeEpoch) return false;
            await hbWaitVisible();
            if (hbLibAbort) { stopped = true; break; }
            const r = await hbLibPage(p, last);
            if (!r || !r.ok || !r.items.length) {
                if (++miss >= 3) { log('第 ' + p + ' 页读不到，已停止'); stopped = true; break; }
                continue;
            }
            miss = 0;
            if (r.last && r.last > last) last = r.last;
            if (p === 1) hbLibLearnPage(r.items.length, last, true);
            hbLibNotePacks(r.packCards, p);
            for (const it of r.items) {
                if (seen[it.id]) continue;
                seen[it.id] = 1;
                const prev = old[it.id];
                it.src = 'list';
                it.page = p;
                if (prev) {
                    hbPurMerge(prev, it);
                    prev.page = p;
                    prev.src = 'list';
                    rows.push(prev);
                } else {
                    rows.push(it);
                }
            }
            pages++;
            if (p === last && probes < HB_LIB_PROBE_MAX && Number(hbPur.pageSize || 0) > 0
                && r.items.length >= hbLibPageSize()) { last++; probes++; }
            setStatus('重建索引 ' + p + '/' + last + ' 页');
            if (pages % 10 === 0) hbPurSave();
        }
        const rest = [];
        for (const r of hbPur.rows) {
            if (seen[r.id]) continue;
            r.src = 'group';
            r.page = 0;
            rest.push(r);
        }
        hbPur.rows = rows.concat(rest);
        hbPur.last = last;
        hbPur.done = [];
        for (let p = 1; p <= Math.min(pages, last); p++) hbPur.done.push(p);
        hbLibReindex();
        hbPur.libRev = HB_LIB_REV;
        hbPur.needFull = stopped ? 1 : 0;
        hbPur.anchor = (!stopped && rows.length) ? rows[0].id : '';
        hbPurSave();
        if (stopped) {
            log('已停止：读了 ' + pages + '/' + last + ' 页，下次扫描重建');
            return false;
        }
        return true;
    }

    async function hbLibDelta(epoch) {
        const tail = Math.max(hbPurLastPage(), Number(hbPur.last || 0), 1);
        const p1 = await hbPurReadPage(1, tail);
        if (!p1 || !p1.ok || !p1.items.length) {
            log('读不到第 1 页，稍后再试');
            return false;
        }
        hbLibNotePacks(p1.packCards, 1);
        const grew = hbLibLearnPage(p1.items.length, Math.max(Number(p1.last || 0), tail), false);
        const first = p1.items[0].id;
        if (hbPur.anchor && first === hbPur.anchor) {
            hbLibMergePage(p1.items);
            if (grew) hbLibReindex();
            hbPurSave();
            log('没有新增条目');
            return true;
        }

        const pick = [];
        let hit = false;
        let over = false;
        for (let p = 1; p <= tail && !hit && !hbLibAbort; p++) {
            if (epoch !== routeEpoch) return false;
            await hbWaitVisible();
            const r = p === 1 ? p1 : await hbPurReadPage(p, tail);
            if (!r || !r.ok || !r.items.length) break;
            if (r.last && r.last > tail) tail = r.last;
            if (p > 1) hbLibNotePacks(r.packCards, p);
            for (const it of r.items) {
                if (it.id === hbPur.anchor) { hit = true; break; }
                pick.push(it);
                if (pick.length > HB_LIB_NEW_MAX) { over = true; break; }
            }
            if (over) break;
            setStatus('查新增 ' + p + ' 页 · 已找到 ' + pick.length + ' 个');
        }

        if (!hit) {
            if (hbLibAbort) { log('已停止查新增'); return false; }
            log(over ? '新增太多，改为全量重建' : '没找到上次的第 1 条，改为全量重建');
            return await hbLibFull(epoch);
        }

        const byId = {};
        for (const r of hbPur.rows) byId[r.id] = r;
        const seen = {};
        const rows = [];
        for (const it of pick) {
            if (seen[it.id]) continue;
            seen[it.id] = 1;
            const prev = byId[it.id];
            it.src = 'list';
            if (prev) {
                hbPurMerge(prev, it);
                rows.push(prev);
            } else {
                rows.push(it);
            }
        }
        for (const r of hbPur.rows) {
            if (!seen[r.id]) rows.push(r);
        }
        hbPur.rows = rows;
        hbPur.anchor = first;
        hbPur.last = Math.max(tail, hbPur.last || 0);
        hbLibReindex();
        hbPurSave();
        log(pick.length ? ('新增 ' + pick.length + ' 个条目') : '没有新增条目');
        return true;
    }

    async function hbLibScan(opts) {
        if (hbLibQueueRun) { hbLibAbort = true; log('正在停止'); return false; }
        if (hbLibRun) { log('正在扫描，请稍候'); return false; }
        if (state.busy) { log('已有任务在执行，请稍候'); return false; }
        const epoch = routeEpoch;
        const force = !!(opts && opts.full);
        hbLibRun = true;
        hbLibAbort = false;
        state.busy = true;
        try {
            let ok;
            if (!hbPur.rows.length || force || !hbPur.anchor || hbPur.needFull) {
                if (!hbPur.rows.length) log('首次扫描，读取全部分页');
                ok = await hbLibFull(epoch);
            } else {
                ok = await hbLibDelta(epoch);
            }
            if (ok && !hbLibAbort && epoch === routeEpoch) {
                const re = await hbLibRecheck(epoch);
                if (re) log('复查 ' + re + ' 页未刮/缺Key 条目');
                const n = await hbLibExpandAll(epoch);
                if (n) log('展开包内共 ' + n + ' 个条目');
                const pr = await hbLibProbeClaims(epoch);
                if (pr.checked) log('核对 ' + pr.checked + ' 个待领取：' + pr.hit + ' 个已兑换');
            }
            return ok;
        } catch (e) {
            log('扫描失败：' + e.message);
            return false;
        } finally {
            hbLibRun = false;
            state.busy = false;
            hbPurSave();
            setStatus('');
            renderStatus();
            hbLibRender();
        }
    }

    function hbLibAutoRebuild() {
        if (!hbLibBootNeed || !hbPur.needFull) return;
        if (hbLibRun || hbLibQueueRun || state.busy) return;
        if (!hbPurIsList() || !hbNewSite()) return;
        if (!hbPur.rows.length) return;
        if (document.visibilityState === 'hidden') return;
        if (!document.querySelector('a[href*="/home/library/content/"]')) return;
        log('缓存待重建，自动扫描列表');
        hbLibScan();
    }

    function hbLibDoc() {
        try { return hbPurFrame().contentDocument; } catch (e) { return null; }
    }

    async function hbLibOpen(path) {
        const url = HB + path;
        if (hbPurFrUrl === url) return true;
        const fr = hbPurFrame();
        hbPurFrUrl = '';
        const ok = await hbFrameLoad(fr, url, 20000);
        hbPurFrUrl = ok ? url : '';
        return ok;
    }

    async function hbLibExpandPack(packId, slow, quiet, deferSave) {
        const r = await hbPurFetchGroup(packId, slow);
        if (!r || !r.ok || !r.items.length) { if (!quiet) log('包页没有加载出来'); return 0; }
        const hit = (hbPur.packRows || []).find((x) => x.id === packId);
        const page = hit ? Number(hit.page || 0) : 0;
        const title = String(r.title || '').trim();
        if (hit && title && !hit.name) hit.name = title;
        const bname = (hit && hit.name) || title;
        const items = r.items.map((it) => {
            it.src = 'group';
            it.pack = packId;
            it.page = page;
            if (bname) it.bundle = bname;
            return it;
        });
        if (bname) {
            const ids = {};
            for (const it of items) ids[it.id] = 1;
            for (const r2 of hbPur.rows) {
                if (r2.pack === packId || ids[r2.id]) r2.bundle = bname;
            }
        }
        hbPurAdd(items);
        if (hit) hit.dd = 1;
        hbLibReindex();
        if (deferSave) hbPurSaveSoon();
        else hbPurSave();
        if (!quiet) log('包内 ' + r.items.length + ' 个条目');
        return r.items.length;
    }

    function hbLibStalePacks() {
        const out = [];
        const seen = {};
        for (const r of hbLibGames()) {
            if (hbLibKey(r) || r.note !== HB_NOKEY_NOTE) continue;
            const id = String(r.pack || '');
            if (!id || seen[id]) continue;
            seen[id] = 1;
            out.push(id);
        }
        return out;
    }

    async function hbLibRecheck(epoch) {
        for (const id of hbLibStalePacks()) {
            const pk = (hbPur.packRows || []).find((x) => x.id === id);
            if (pk && Number(pk.dd) > 0) pk.dd = 0;
        }
        const pick = (wantNoKey) => {
            const out = [];
            for (const r of hbLibGames()) {
                if (hbLibKey(r) || r.src === 'group') continue;
                if ((r.note === HB_NOKEY_NOTE) !== wantNoKey) continue;
                const p = Number(r.page || 0);
                if (p > 0 && out.indexOf(p) < 0) out.push(p);
            }
            return out;
        };
        const pages = pick(true).concat(pick(false));
        const cap = Math.min(pages.length, HB_LIB_RECHECK_MAX);
        if (pages.length > cap) log('条目较多，只复查前 ' + cap + ' 页（缺Key 页优先）');
        const last = hbPurLastPage();
        for (let i = 0; i < cap; i++) {
            if (hbLibAbort || epoch !== routeEpoch) break;
            await hbWaitVisible();
            if (hbLibAbort) break;
            const p = pages[i];
            const nk = hbLibGames().filter((r) => !hbLibKey(r) && r.note === HB_NOKEY_NOTE
                && Number(r.page || 0) === p).length;
            setStatus('复查第 ' + p + ' 页 ' + (i + 1) + '/' + cap + ' · 缺Key ' + nk + ' 个');
            const r = await hbPurReadPage(p, last);
            if (!r || !r.ok || !r.items.length) continue;
            hbLibMergePage(r.items);
            if ((i + 1) % 5 === 0) hbPurSave();
        }
        hbPurSave();
        return cap;
    }

    async function hbLibExpandAll(epoch) {
        const list = (hbPur.packRows || []).filter((p) => p.id && !p.dd);
        if (!list.length) return 0;
        let n = 0;
        let bad = 0;
        for (let i = 0; i < list.length; i++) {
            if (hbLibAbort || epoch !== routeEpoch) break;
            await hbWaitVisible();
            if (hbLibAbort) break;
            const p = list[i];
            setStatus('展开包 ' + (i + 1) + '/' + list.length + ' · ' + String(p.name || '').slice(0, 16));
            let got = 0;
            try { got = await hbLibExpandPack(p.id, false, true, true); } catch (e) { got = 0; }
            if (!got && !hbLibAbort && epoch === routeEpoch) {
                await hbWaitVisible();
                try { got = await hbLibExpandPack(p.id, true, true, true); } catch (e) { got = 0; }
            }
            if (got) {
                n += got;
            } else {
                p.dd = -1;
                bad++;
            }
            hbPurSaveSoon();
            hbLibRender();
        }
        hbLibReindex();
        hbPurSave();
        if (bad) log('有 ' + bad + ' 个包没读完，可在游戏库里点包名重试');
        return n;
    }

    async function hbLibReloadPacks() {
        if (state.busy || hbLibRun) { log('已有任务在执行，请稍候'); return; }
        const list = (hbPur.packRows || []).filter((p) => p.id);
        if (!list.length) { log('缓存里还没有包页链接'); return; }
        const yes = await askConfirm('重新读取 ' + list.length + ' 个包页，期间页面需保持前台。', '重读');
        if (!yes) return;
        const epoch = routeEpoch;
        for (const p of list) p.dd = 0;
        hbPurSave();
        state.busy = true;
        try {
            const n = await hbLibExpandAll(epoch);
            log(n ? ('重读包内共 ' + n + ' 个条目') : '没有读到包内条目');
        } catch (e) {
            log('重读失败：' + e.message);
        } finally {
            state.busy = false;
            setStatus('');
            renderStatus();
            hbLibRender();
        }
    }

    async function hbLibDetect(b) {
        if (!b || !b.packId || state.busy) return 0;
        state.busy = true;
        setStatus('检测包…');
        try {
            const n = await hbLibExpandPack(b.packId);
            if (n) return n;
            return await hbLibExpandPack(b.packId, true);
        } catch (e) {
            log('检测失败：' + e.message);
            return 0;
        } finally {
            state.busy = false;
            setStatus('');
        }
    }

    async function hbLibProbeRow(row) {
        const id = row.id;
        let path = (row.reveal && HB_CONTENT_RE.test(row.reveal)) ? row.reveal : '';
        if (!path && HB_CONTENT_RE.test(String(row.path || ''))) path = row.path;
        if (!path && row.pack) {
            await hbLibOpen('/home/library/group/' + row.pack);
            await hbWaitFor(() => {
                const d = hbLibDoc();
                return !!(d && (hbButtonFor(id, d) || hbItemsInDoc(d).length));
            }, 12000);
            path = hbContentInGroup(id, hbLibDoc());
        }
        if (!path && row.page) {
            await hbLibOpen('/home/library?page=' + row.page);
            await hbWaitFor(() => hbItemsInDoc(hbLibDoc()).length > 0, 12000);
            const list = hbItemsInDoc(hbLibDoc());
            const hit = list.find((x) => x.id === id) || list.find((x) => x.name === row.name);
            if (hit) {
                hbPurMerge(row, hit);
                row.note = hit.note || '';
                row.redeemable = hit.redeemable;
                return true;
            }
        }
        if (!path) return false;
        await hbLibOpen(path);
        await hbWaitFor(() => {
            const d = hbLibDoc();
            if (!d || !d.body) return false;
            return !!(hbButtonFor(id, d) || hbKeysInDom(d).length || hbNoKeyHit(d)
                || hbExpiredHit(d) || hbNameBox(d, row.name));
        }, 15000);

        const d = hbLibDoc();
        if (!d) return false;
        const key = hbKeysInDom(d)[0] || hbKeyFromProps(hbButtonFor(id, d));
        if (key) {
            row.key = key;
            row.note = '';
            row.park = '';
            row.redeemable = true;
            return true;
        }
        if (hbNoKeyHit(d)) {
            row.note = HB_NOKEY_NOTE;
            row.redeemable = true;
            return true;
        }
        if (hbExpiredHit(d)) {
            row.note = HB_EXPIRED_NOTE;
            row.redeemable = false;
            return true;
        }
        const st = hbPageState(d);
        if (st === 'gone') {
            row.park = 'gone';
            row.note = HB_PARK_NOTE.gone;
            row.redeemable = false;
            return true;
        }
        if (st === 'redeemed') {
            row.park = 'redeemed';
            row.note = HB_PARK_NOTE.redeemed;
            row.redeemable = false;
            return true;
        }
        if (hbButtonFor(id, d)) {
            if (row.park === 'claim') {
                row.note = HB_PARK_NOTE.claim;
                row.redeemable = false;
                return true;
            }
            row.note = '';
            row.park = '';
            row.redeemable = true;
            return true;
        }
        const st2 = hbItemStateIn(d, id, row.name);
        if (st2 === 'claim') {
            if (row.park === 'claim') {
                row.note = HB_PARK_NOTE.claim;
                row.redeemable = false;
                return true;
            }
            row.note = '';
            row.park = '';
            row.redeemable = true;
            return true;
        }
        if (st2 === 'redeemed' || st2 === 'gone') {
            row.park = st2;
            row.note = HB_PARK_NOTE[st2] || '';
            row.redeemable = false;
            return true;
        }
        return false;
    }

    async function hbLibProbeClaims(epoch, list) {
        const todo = Array.isArray(list)
            ? list.filter((r) => r && !hbLibKey(r) && r.park === 'claim')
            : hbLibGames().filter((r) => !hbLibKey(r) && r.park === 'claim' && !hbProbeDone(r)).slice(0, 20);
        if (!todo.length) return { checked: 0, hit: 0 };
        let checked = 0;
        let hit = 0;
        for (let i = 0; i < todo.length; i++) {
            if (hbLibAbort || (epoch !== undefined && epoch !== routeEpoch)) break;
            await hbWaitVisible();
            if (hbLibAbort || (epoch !== undefined && epoch !== routeEpoch)) break;
            const row = hbPur.rows.find((r) => r.id === todo[i].id);
            if (!row || hbLibKey(row) || row.park !== 'claim') continue;
            setStatus('核对待领取 ' + (i + 1) + '/' + todo.length + ' · ' + String(row.name || '').slice(0, 16));
            let changed = false;
            try { changed = !!(await hbPurProbeClaim(row.id)); } catch (e) {}
            if (changed) {
                if (row.park === 'claim') hbPurPark(row.id, 'redeemed', true, HB_PROBE_REV);
                hit++;
                libHit(row.id, 'skip');
            }
            row.probed = 1;
            row.probeRev = HB_PROBE_REV;
            checked++;
            hbLibDirty();
            hbLibPatchRow(row.id);
            hbPurSaveSoon();
        }
        if (checked) hbPurSave();
        return { checked: checked, hit: hit };
    }

    function hbSyncCurrentContent() {
        if (SITE.id !== 'humble' || !hbNewSite()) return false;
        const m = HB_CONTENT_RE.exec(location.pathname.replace(/\/+$/, ''));
        if (!m) return false;
        const id = m[1].toLowerCase();
        const row = hbPur.rows.find((r) => r.id === id);
        if (!row || hbLibKey(row)) return false;
        const key = hbKeysInDom(document)[0] || hbKeyFromProps(hbButtonFor(id, document));
        if (key) {
            row.key = key;
            row.park = '';
            row.note = '';
            row.redeemable = true;
            hbLibDirty();
            hbPurSaveSoon();
            return true;
        }
        if (row.park !== 'claim') return false;
        const st = hbItemStateIn(document, id, row.name);
        if (st === 'redeemed' || st === 'gone') {
            hbPurPark(id, st, true, HB_PROBE_REV);
            return true;
        }
        return false;
    }

    async function hbLibRefreshBundle() {
        if (!hbLibPick) { log('先选一个包'); return; }
        if (state.busy) { log('已有任务在执行，请稍候'); return; }
        const name = hbLibPick;
        const b = hbLibBundles().find((x) => x.name === name);
        state.busy = true;
        hbLibAbort = false;
        try {
            const todo = hbLibGames().filter((r) => hbLibName(r) === name && hbLibTodo(r))
                .sort((x, y) => (hbLibNoKey(y) ? 1 : 0) - (hbLibNoKey(x) ? 1 : 0));
            const claims = hbLibGames().filter((r) => hbLibName(r) === name && !hbLibKey(r) && r.park === 'claim');
            if (!todo.length && !claims.length) {
                log('这个包没有待刷新的条目');
                libRep = null;
                libSay('这个包没有待刷新的条目');
                return;
            }
            const pages = [];
            const loose = [];
            for (const r of todo) {
                const p = Number(r.page || 0);
                if (p > 0) { if (pages.indexOf(p) < 0) pages.push(p); }
                else loose.push(r);
            }
            const last = hbPurLastPage();
            for (let i = 0; i < pages.length; i++) {
                if (hbLibAbort) break;
                await hbWaitVisible();
                const p = pages[i];
                const mine = todo.filter((r) => Number(r.page || 0) === p);
                const nk = mine.filter(hbLibNoKey).length;
                setStatus('复查第 ' + p + ' 页 ' + (i + 1) + '/' + pages.length
                    + ' · ' + mine.length + ' 个待查' + (nk ? ' · 缺Key ' + nk : ''));
                const r = await hbLibPage(p, last);
                if (!r || !r.ok || !r.items.length) {
                    for (const x of mine) libHit(x.id, 'fail', '第 ' + p + ' 页没读到');
                    continue;
                }
                hbLibMergePage(r.items);
                hbLibDirty();
                for (const x of mine) {
                    if (hbLibKey(x)) libHit(x.id, 'ok');
                    else if (hbLibNoKey(x)) libHit(x.id, 'nokey');
                    else hbLibPatchRow(x.id);
                }
                hbPurSaveSoon();
            }
            for (let j = 0; j < loose.length; j++) {
                if (hbLibAbort) break;
                await hbWaitVisible();
                setStatus('逐项复查 ' + (j + 1) + '/' + loose.length + ' · ' + String(loose[j].name).slice(0, 16));
                try {
                    if (await hbLibProbeRow(loose[j])) {
                        hbLibDirty();
                        if (hbLibKey(loose[j])) libHit(loose[j].id, 'ok');
                        else if (hbLibNoKey(loose[j])) libHit(loose[j].id, 'nokey');
                        else hbLibPatchRow(loose[j].id);
                    } else {
                        libHit(loose[j].id, 'fail', '没读到状态');
                    }
                } catch (e) {
                    libHit(loose[j].id, 'fail', e.message);
                }
                hbPurSaveSoon();
            }
            if (b && b.packId && !hbLibAbort && todo.some((r) => !hbLibKey(r))) {
                await hbWaitVisible();
                setStatus('包页复查 · ' + String(b.name || '').slice(0, 16));
                await hbLibExpandPack(b.packId, true, true, true);
                hbLibPatchStats();
            }
            let claimRes = { checked: 0, hit: 0 };
            if (claims.length && !hbLibAbort) {
                claimRes = await hbLibProbeClaims(routeEpoch, claims);
                hbLibPatchStats();
            }
            log('刷新完成：复查 ' + pages.length + ' 页'
                + (loose.length ? ('、逐项 ' + loose.length + ' 个') : '')
                + (claimRes.checked ? ('、核对待领取 ' + claimRes.checked + ' 个（' + claimRes.hit + ' 个已兑换）') : ''));
        } finally {
            state.busy = false;
            hbPurSave();
            setStatus('');
            renderStatus();
            hbLibRender();
        }
    }

    function hbLibQueueText(kind, n) {
        const mins = Math.max(1, Math.ceil(n * 9 / 60));
        if (kind === 'detail') {
            return '全量详情扫描会逐项打开并尝试兑换，共 ' + n + ' 个条目，预计 ' + mins + ' 分钟。\n'
                + '扫描期间页面必须保持前台，切到后台会暂停。\n'
                + '已缓存的 Key 会跳过。';
        }
        return '全量刮 Key 会逐项打开并尝试兑换，共 ' + n + ' 个待刮条目，预计 ' + mins + ' 分钟。\n'
            + '已缓存的 Key 会跳过。';
    }

    async function hbLibQueue() {
        if (state.busy || hbLibQueueRun) { log('已有任务在执行，请稍候'); return; }
        const all = hbLibGames();
        const todo = all.filter((r) => !hbLibKey(r)
            && r.park !== 'coupon' && r.park !== 'gone' && r.park !== 'drm'
            && r.park !== 'redeemed' && r.park !== 'claim');
        if (!todo.length) { log('没有需要详情扫描的条目'); return; }
        const yes = await askConfirm(hbLibQueueText('detail', todo.length), '开始扫描');
        if (!yes) return;
        await hbLibRunQueue(todo);
    }

    async function hbLibRevealAll() {
        if (state.busy || hbLibQueueRun) { log('已有任务在执行，请稍候'); return; }
        const todo = hbLibGames().filter(hbLibTodo);
        if (!todo.length) { log('全库没有待刮或待复查的条目'); return; }
        const yes = await askConfirm(hbLibQueueText('reveal', todo.length), '开始刮 Key');
        if (!yes) return;
        await hbLibRunQueue(todo);
    }

    async function hbLibRunQueue(todo) {
        hbLibQueueRun = true;
        hbLibAbort = false;
        state.busy = true;
        let ok = 0;
        let bad = 0;
        try {
            for (let i = 0; i < todo.length; i++) {
                if (hbLibAbort) break;
                await hbWaitVisible();
                if (hbLibAbort) break;
                const row = todo[i];
                setStatus('详情扫描 ' + (i + 1) + '/' + todo.length + ' · ' + row.name.slice(0, 18));
                try {
                    const key = await hbPurRevealInFrame(row.id, true);
                    if (key) {
                        row.key = key;
                        row.note = '';
                        row.park = '';
                        row.redeemable = true;
                        ok++;
                    } else bad++;
                } catch (e) {
                    if (e.nokey) {
                        row.note = HB_NOKEY_NOTE;
                        row.redeemable = true;
                    } else if (e.expired) {
                        row.note = HB_EXPIRED_NOTE;
                        row.redeemable = false;
                    } else if (e.region) {
                        row.note = HB_REGION_NOTE;
                        row.redeemable = false;
                    } else if (e.redeemed || e.gone) {
                        row.park = e.gone ? 'gone' : 'redeemed';
                        row.note = HB_PARK_NOTE[row.park] || '';
                        row.redeemable = false;
                    }
                    bad++;
                }
                hbPurSaveSoon();
                renderStatus();
                await sleep(600);
            }
        } finally {
            hbLibQueueRun = false;
            state.busy = false;
            hbPurSave();
            setStatus('');
            renderStatus();
            hbLibRender();
        }
        log((hbLibAbort ? '已停止：' : '详情扫描完成：') + '成功 ' + ok + (bad ? ('，失败 ' + bad) : ''));
    }

    async function hbLibCopyAll() {
        const list = hbLibGames().filter(hbLibKey);
        if (!list.length) { log('全库还没有已刮的 Key'); return 0; }
        const yes = await askConfirm('将复制全库 ' + list.length + ' 个 Key。', '复制');
        if (!yes) return 0;
        copyToClipboard(buildRowsText(list.map(hbPurRowOut)), '已复制全库 ' + list.length + ' 个 Key');
        return list.length;
    }

    function hbPackRoute(route) {
        const r = route || getRoute();
        return (r.type === 'detail' || r.type === 'group') ? r : null;
    }

    function hbPackId(route) {
        const r = hbPackRoute(route);
        return (r && r.type === 'group') ? String(r.orderId).toLowerCase() : '';
    }

    function hbPackRowsOf(items) {
        return items.map((it) => ({
            name: String(it.name || ('条目 ' + String(it.id).slice(0, 8))),
            orderId: it.id,
            orderName: it.bundle || 'Humble 游戏库',
            key: it.key || '',
            type: it.type || 'steam',
            redeemable: !!it.redeemable,
            skipReason: it.key ? '' : (it.note || '待刮'),
            raw: { itemId: it.id, hbNew: true, redeemedAt: '', expires: '' },
        }));
    }

    async function hbPackLoad() {
        const pack = hbPackId();
        await hbWaitFor(() => hbEntsWithEl(document).length > 0
            || hbItemsInDoc(document, true).length > 0, 12000);
        const items = hbPurEntsInDoc(document, pack);
        if (!items.length) return [];
        hbPurAdd(items);
        hbPurSave();
        state.rows = hbPackRowsOf(items);
        state.scannedRoute = routeKey(getRoute());
        state.scannedScope = state.scope;
        return items;
    }

    async function hbPackReveal() {
        if (hbLibQueueRun || hbPurRun || hbLibRun) { log('已有任务在执行，请稍候'); return; }
        if (state.busy) { log('已有任务在执行，请稍候'); return; }
        if (!hbPackRoute()) return;
        state.busy = true;
        hbPurAbort = false;
        let ok = 0;
        let nokey = 0;
        let bad = 0;
        try {
            setStatus('读取包内条目');
            const items = await hbPackLoad();
            if (!items.length) { log('这个包没有读到条目'); return; }
            renderDetail();
            renderStatus();
            const todo = items.filter((it) => !it.key && (it.redeemable || it.note === HB_NOKEY_NOTE));
            if (!todo.length) { log('这个包没有待刮的条目'); return; }
            log('开始刮 ' + todo.length + ' 个条目');
            for (let i = 0; i < todo.length; i++) {
                if (hbPurAbort) break;
                const it = todo[i];
                const nm = String(it.name || '').slice(0, 18);
                setStatus('刮 Key ' + (i + 1) + '/' + todo.length + ' · ' + nm);
                try {
                    const key = await hbPurRevealInFrame(it.id, true);
                    if (key) { hbPurMark(it.id, key); ok++; }
                    else bad++;
                } catch (e) {
                    if (e.nokey) { hbPurNoKey(it.id); nokey++; }
                    else if (e.expired) { hbPurExpired(it.id); bad++; }
                    else if (e.region) { hbPurNoRegion(it.id); bad++; }
                    else if (e.redeemed || e.gone) { hbPurPark(it.id, e.gone ? 'gone' : 'redeemed'); bad++; }
                    else { bad++; log('刮取失败：' + nm + ' · ' + e.message); }
                }
                hbPurSaveSoon();
                renderStatus();
                if (i < todo.length - 1) await sleep(600);
            }
        } finally {
            state.busy = false;
            setStatus('');
            hbPurSave();
            renderStatus();
            renderDetail();
        }
        log((hbPurAbort ? '已停止：' : '刮完 ' + (ok + nokey + bad) + ' 个：')
            + '成功 ' + ok + (nokey ? '，缺Key ' + nokey : '') + (bad ? '，失败 ' + bad : ''));
    }

    async function hbPackCopy() {
        if (!hbPackRoute()) return;
        if (!state.rows.length) await hbPackLoad();
        const n = copyAllRevealed();
        if (n) {
            state.hint = { text: '已复制 ' + n + ' 个 Key', until: Date.now() + 4000 };
            renderStatus();
            setTimeout(renderStatus, 4050);
        }
        return n;
    }

    async function hbPackActivate() {
        if (!hbPackRoute()) return;
        if (!CONFIG.enableSteamActivate) { log('Steam 批量激活已在设置里关闭'); return; }
        if (!state.rows.length) await hbPackLoad();
        await doActivateSteam('all');
    }

    const KSD_ICO = {
        brand: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 9.6a3.4 3.4 0 1 1 3.2-4.6L14 10.2V13h-2.5v-1.8H9.7V9.6H5.6Z"/><circle cx="5.2" cy="5.6" r="1"/></svg>',
        search: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.4 10.4 14 14"/></svg>',
        close: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4 4 12"/></svg>',
        more: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.5" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12.5" cy="8" r="1.2" fill="currentColor" stroke="none"/></svg>',
        refresh: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.2 8a5.2 5.2 0 1 1-1.4-3.6"/><path d="M13.5 2.8v2.8h-2.8"/></svg>',
        gear: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.2"/><path d="M8 2.2v1.6M8 12.2v1.6M2.2 8h1.6M12.2 8h1.6M3.9 3.9l1.1 1.1M11 11l1.1 1.1M12.1 3.9 11 5M5 11l-1.1 1.1"/></svg>',
        warn: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.4 14 13H2L8 2.4Z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.4" r=".6" fill="currentColor" stroke="none"/></svg>',
    };

    function flashCopyBtn(btn, baseText) {
        if (!btn) return;
        const orig = baseText || btn.getAttribute('data-label') || btn.textContent;
        btn.setAttribute('data-label', orig);
        btn.textContent = '已复制 ✓';
        btn.classList.add('ksd-copied');
        clearTimeout(btn._ksdCopyT);
        btn._ksdCopyT = setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove('ksd-copied');
        }, 1400);
    }

    function hbLibBundles() {
        return hbLibIndex(true).bundles;
    }

    function hbLibPass(b) {
        if (hbLibFilter === 'need') return b.need > 0;
        if (hbLibFilter === 'nokey') return b.nokey > 0;
        return true;
    }

    function hbLibVisible(bundles) {
        const q = hbLibQ.toLowerCase();
        return bundles.filter((b) => hbLibPass(b) && hbLibMatch(b, q));
    }

    function hbLibMatch(b, q) {
        if (!q) return true;
        if (b.name.toLowerCase().indexOf(q) >= 0) return true;
        return b.rows.some((r) => String(r.name || '').toLowerCase().indexOf(q) >= 0);
    }

    function hbLibChip(id, text, cls, active) {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = text;
        el.className = 'ksd-lib-chip' + (cls ? ' ksd-lib-' + cls : '') + (active ? ' ksd-chip-on' : '');
    }

    function hbLibPackTone(b) {
        if (!b || !b.rows.length) return 'dim';
        if (b.nokey > 0) return 'bad';
        if (b.need > 0) return 'warn';
        if (b.got > 0) return 'ok';
        return 'dim';
    }

    function hbLibPlatSlug(p) {
        if (p === 'Steam') return 'steam';
        if (p === 'Epic') return 'epic';
        if (p === 'GOG') return 'gog';
        if (p === 'DRM Free') return 'drm';
        return 'other';
    }

    function hbLibSyncRows() {
        if (!hbLibPick) { state.rows = []; return; }
        hbPur.pick = [hbLibPick];
        const b = hbLibIndex().byName.get(hbLibPick);
        state.rows = b ? b.rows.map(hbPurRowOut) : [];
    }

    function libSay(text) {
        const box = document.getElementById('ksd-lib-status');
        if (!box) return;
        box.textContent = text || '';
        box.title = text || '';
        box.classList.toggle('ksd-live', !!hbLibOp && !!text);
    }

    function libNote(id, text, tone) {
        if (!id) return;
        libMarks[id] = { text: text, tone: tone };
        const el = document.querySelector('#ksd-lib-list .ksd-lib-row[data-id="' + id + '"] .ksd-lib-right');
        if (!el) return;
        let s = el.querySelector('.ksd-lib-note');
        if (!s) {
            s = document.createElement('span');
            el.insertBefore(s, el.firstChild);
        }
        s.className = 'ksd-lib-note ksd-lib-t-' + tone;
        s.textContent = text;
    }

    function libStart() {
        hbLibOp = true;
        libRep = { ok: 0, nokey: [], fail: [], skip: [] };
        libMarks = {};
        libSay('');
        setProgressBar('ksd-lib-prog', true, 0);
    }

    function libHit(id, kind, why) {
        if (!libRep) return;
        const row = hbLibIndex().byId.get(id) || hbPur.rows.find((r) => r.id === id);
        const nm = row ? String(row.name || '') : String(id || '').slice(0, 8);
        if (kind === 'ok') libRep.ok++;
        else if (kind === 'nokey') libRep.nokey.push(nm);
        else if (kind === 'skip') libRep.skip.push(nm);
        else libRep.fail.push(nm + (why ? '：' + why : ''));
        if (hbLibOp) hbLibPatchRow(id);
    }

    function libDone(prefix) {
        hbLibOp = false;
        setProgressBar('ksd-lib-prog', false, 0);
        const r = libRep;
        libRep = null;
        if (!r) return;
        const parts = [];
        if (r.ok) parts.push('成功 ' + r.ok);
        if (r.nokey.length) {
            parts.push('缺Key ' + r.nokey.length + '（' + r.nokey.slice(0, 3).join('、')
                + (r.nokey.length > 3 ? ' 等' : '') + '）');
        }
        if (r.fail.length) {
            parts.push('失败 ' + r.fail.length + '（' + r.fail.slice(0, 2).join('、')
                + (r.fail.length > 2 ? ' 等' : '') + '）');
        }
        if (r.skip.length) parts.push('跳过 ' + r.skip.length);
        libSay(prefix + '：' + (parts.length ? parts.join(' · ') : '没有变化'));
    }

    function hbLibRenderSide(bundles) {
        const box = document.getElementById('ksd-lib-packs');
        if (!box) return;
        const list = hbLibVisible(bundles);
        const html = list.map((b) => {
            const on = b.name === hbLibPick;
            const tone = hbLibPackTone(b);
            const pct = b.rows.length ? Math.round((b.got / b.rows.length) * 100) : 0;
            return '<button class="ksd-lib-pack' + (on ? ' ksd-on' : '') + '" data-lib="pack"'
                + ' data-name="' + escapeHtml(b.name) + '">'
                + '<i class="ksd-lib-pdot ksd-lib-t-' + tone + '"></i>'
                + '<span class="ksd-lib-pn">' + escapeHtml(b.name) + '</span>'
                + '<em>' + (b.rows.length ? (b.got + '/' + b.rows.length) : '未检测') + '</em>'
                + '<i class="ksd-lib-pbar"><i style="width:' + pct + '%"></i></i>'
                + '</button>';
        }).join('');
        box.innerHTML = html || '<div class="ksd-lib-empty">'
            + (hbLibFilter === 'need' ? '没有带未刮条目的包' : hbLibFilter === 'nokey' ? '没有带缺Key条目的包' : '没有匹配的包')
            + '</div>';
        const n = document.getElementById('ksd-lib-packs-n');
        if (n) n.textContent = String(list.length);
        const seg = document.getElementById('ksd-lib-fseg');
        if (seg) {
            for (const b of Array.from(seg.children)) {
                b.classList.toggle('ksd-on', b.getAttribute('data-f') === hbLibFilter);
            }
        }
    }

    function hbLibJumpUrl(r) {
        const pack = String((r && r.pack) || '');
        if (/^[0-9a-f-]{8,}$/i.test(pack)) return HB + '/home/library/group/' + pack;
        const p = Number((r && r.page) || 0);
        if (p > 0) return HB + '/home/library?page=' + p;
        const path = String((r && (r.reveal || r.path)) || '');
        if (HB_CONTENT_RE.test(path)) return HB + path;
        return '';
    }

    function hbLibJumpIcon(r) {
        if (!hbLibTodo(r)) return '';
        const url = hbLibJumpUrl(r);
        if (!url) return '';
        const title = String((r && r.pack) || '')
            ? '新标签打开旧 Choice 包页'
            : ('新标签打开第 ' + Number(r.page) + ' 页');
        return '<a class="ksd-lib-jump" href="' + escapeHtml(url) + '" target="_blank" rel="noopener"'
            + ' title="' + escapeHtml(title) + '">'
            + '<svg viewBox="0 0 16 16" aria-hidden="true">'
            + '<path d="M9 2h5v5"/><path d="M14 2 7.5 8.5"/>'
            + '<path d="M12.5 9.5v2.7a1.8 1.8 0 0 1-1.8 1.8H3.8A1.8 1.8 0 0 1 2 12.2V5.3c0-1 .8-1.8 1.8-1.8h2.7"/>'
            + '</svg></a>';
    }

    function hbLibRowHtml(r) {
        const status = hbLibStatus(r);
        const tone = hbLibTone(r);
        const key = hbLibKey(r) ? String(r.key) : '';
        const mk = libMarks[r.id]
            ? '<span class="ksd-lib-note ksd-lib-t-' + libMarks[r.id].tone + '">'
                + escapeHtml(libMarks[r.id].text) + '</span>'
            : '';
        const right = key
            ? mk
                + (r.note ? '<span class="ksd-lib-st ksd-lib-t-warn">' + escapeHtml(r.note) + '</span>' : '')
                + '<code class="ksd-lib-key" data-lib="copy-key" data-key="' + escapeHtml(key) + '" title="点击复制：' + escapeHtml(key) + '">' + escapeHtml(key) + '</code>'
                + '<button class="ksd-lib-copy" data-lib="copy-key" data-key="' + escapeHtml(key) + '">复制</button>'
            : mk + '<span class="ksd-lib-st ksd-lib-t-' + tone + '">' + escapeHtml(status) + '</span>';
        return '<div class="ksd-lib-row" data-id="' + escapeHtml(r.id) + '">'
            + '<i class="ksd-lib-dot ksd-lib-t-' + tone + '"></i>'
            + '<span class="ksd-lib-nw">'
            + '<span class="ksd-lib-nm" title="' + escapeHtml(r.name) + '">' + escapeHtml(r.name) + '</span>'
            + hbLibJumpIcon(r)
            + '</span>'
            + '<span class="ksd-lib-right">' + right + '</span>'
            + '</div>';
    }

    function hbLibPatchStats() {
        const idx = hbLibIndex(true);
        const c = idx.counts;
        hbLibChip('ksd-lib-c-total', '条目 ' + c.total, '', hbLibFilter === 'all');
        hbLibChip('ksd-lib-c-got', '已刮 ' + c.got, 'ok', false);
        hbLibChip('ksd-lib-c-need', '未刮 ' + c.need, 'warn', hbLibFilter === 'need');
        hbLibChip('ksd-lib-c-nokey', '缺Key ' + c.nokey, 'bad', hbLibFilter === 'nokey');
        const b = idx.byName.get(hbLibPick);
        const sub = document.getElementById('ksd-lib-sub');
        if (sub && b && b.rows.length) {
            sub.textContent = b.rows.length + ' 个游戏 · 已刮 ' + b.got + ' · 未刮 ' + b.need
                + (b.packId && !b.dd ? ' · 点包名检测整包' : '');
        }
        const side = document.getElementById('ksd-lib-packs');
        if (!side || !b) return;
        const pct = b.rows.length ? Math.round((b.got / b.rows.length) * 100) : 0;
        const tone = hbLibPackTone(b);
        for (const el of Array.from(side.querySelectorAll('.ksd-lib-pack'))) {
            if (el.getAttribute('data-name') !== hbLibPick) continue;
            const em = el.querySelector('em');
            if (em) em.textContent = b.rows.length ? (b.got + '/' + b.rows.length) : '未检测';
            const dot = el.querySelector('.ksd-lib-pdot');
            if (dot) dot.className = 'ksd-lib-pdot ksd-lib-t-' + tone;
            const bar = el.querySelector('.ksd-lib-pbar i');
            if (bar) bar.style.width = pct + '%';
            break;
        }
    }

    function hbLibPatchRow(id) {
        const el = document.getElementById('ksd-lib');
        if (!el || !el.classList.contains('ksd-open')) return;
        if (!id) return;
        const idx = hbLibIndex(true);
        const row = idx.byId.get(id);
        if (row) {
            const box = document.getElementById('ksd-lib-list');
            const old = box ? box.querySelector('.ksd-lib-row[data-id="' + id + '"]') : null;
            if (old && old.parentNode) {
                const tmp = old.ownerDocument.createElement('div');
                tmp.innerHTML = hbLibRowHtml(row);
                if (tmp.firstElementChild) old.parentNode.replaceChild(tmp.firstElementChild, old);
            }
        }
        hbLibPatchStats();
    }

    function hbLibRenderMain(idx) {
        const box = document.getElementById('ksd-lib-list');
        if (!box) return;
        const all = idx ? idx.bundles : hbLibBundles();
        let b = (idx ? idx.byName.get(hbLibPick) : all.find((x) => x.name === hbLibPick)) || null;
        if (!b && hbLibPick && all.length) {
            b = all[0];
            hbLibPick = b.name;
            hbLibSyncRows();
        }
        const title = document.getElementById('ksd-lib-title');
        const sub = document.getElementById('ksd-lib-sub');
        if (!b) {
            const any = all.length > 0;
            if (title) title.textContent = any ? '当前筛选下没有包' : '还没有缓存';
            if (sub) sub.textContent = any ? '换个筛选条件或清空搜索' : '点页面上的「扫描」建立索引';
            box.innerHTML = '<div class="ksd-lib-empty">'
                + (any ? '当前筛选下没有包。' : '左侧还没有包，先点「扫描」。') + '</div>';
            hbLibSetActs(false);
            return;
        }
        hbLibSetActs(true);
        const q = hbLibQ.toLowerCase();
        let rows = b.rows;
        if (q && b.name.toLowerCase().indexOf(q) < 0) {
            rows = rows.filter((r) => String(r.name || '').toLowerCase().indexOf(q) >= 0);
        }
        if (title) title.textContent = b.name;
        if (sub) {
            sub.textContent = b.rows.length
                ? (b.rows.length + ' 个游戏 · 已刮 ' + b.got + ' · 未刮 ' + b.need
                    + (b.packId && !b.dd ? ' · 点包名检测整包' : ''))
                : '还没检测 · 点一下这个包读取条目';
        }
        if (!b.rows.length) {
            box.innerHTML = '<div class="ksd-lib-empty">这个包还没有检测，点左侧包名读取条目。</div>';
            return;
        }
        const groups = new Map();
        for (const r of rows) {
            const p = hbPlatOfRow(r);
            if (!groups.has(p)) groups.set(p, []);
            groups.get(p).push(r);
        }
        const rank = (p) => {
            const i = HB_PLAT_ORDER.indexOf(p);
            if (i >= 0) return i;
            return p === '其他' ? 99 : 50;
        };
        const names = Array.from(groups.keys()).sort((x, y) => rank(x) - rank(y)
            || String(x).localeCompare(String(y)));
        const html = names.map((p) => {
            const list = groups.get(p);
            const gotN = list.filter(hbLibCounted).length;
            return '<div class="ksd-lib-plat"><span class="ksd-plat-pill ksd-plat-' + hbLibPlatSlug(p) + '">'
                + escapeHtml(p) + '</span><em>' + gotN + '/' + list.length + '</em></div>'
                + list.map(hbLibRowHtml).join('');
        }).join('');
        box.innerHTML = html || '<div class="ksd-lib-empty">没有匹配的游戏</div>';
    }

    function hbLibSetActs(on) {
        const el = document.getElementById('ksd-lib');
        if (!el) return;
        for (const b of Array.from(el.querySelectorAll('.ksd-lib-acts button'))) {
            if (b.getAttribute('data-lib') === 'settings') continue;
            b.disabled = !on;
        }
    }

    function hbLibRender() {
        const el = document.getElementById('ksd-lib');
        if (!el || !el.classList.contains('ksd-open')) return;
        const steam = document.getElementById('ksd-lib-steam');
        if (steam) steam.hidden = !CONFIG.enableSteamActivate;
        const idx = hbLibIndex(true);
        const c = idx.counts;
        hbLibChip('ksd-lib-c-total', '条目 ' + c.total, '', hbLibFilter === 'all');
        hbLibChip('ksd-lib-c-got', '已刮 ' + c.got, 'ok', false);
        hbLibChip('ksd-lib-c-need', '未刮 ' + c.need, 'warn', hbLibFilter === 'need');
        hbLibChip('ksd-lib-c-nokey', '缺Key ' + c.nokey, 'bad', hbLibFilter === 'nokey');
        const clr = document.getElementById('ksd-lib-q-clr');
        if (clr) clr.hidden = !hbLibQ;
        const all = idx.bundles;
        const visible = hbLibVisible(all);
        if (!visible.some((b) => b.name === hbLibPick)) {
            hbLibPick = visible[0] ? visible[0].name : '';
        }
        hbLibSyncRows();
        hbLibRenderSide(all);
        hbLibRenderMain(idx);
    }

    function hbLibScheduleFilter() {
        if (!hbLibQ || (hbPur.rows && hbPur.rows.length < 400)) {
            if (hbLibSearchRaf) {
                if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(hbLibSearchRaf);
                else clearTimeout(hbLibSearchRaf);
                hbLibSearchRaf = 0;
            }
            hbLibRender();
            return;
        }
        if (hbLibSearchRaf) return;
        const run = () => { hbLibSearchRaf = 0; hbLibRender(); };
        if (typeof requestAnimationFrame === 'function') hbLibSearchRaf = requestAnimationFrame(run);
        else hbLibSearchRaf = setTimeout(run, 0);
    }

    function hbLibStepPack(dir) {
        const box = document.getElementById('ksd-lib-packs');
        if (!box) return;
        const btns = Array.from(box.querySelectorAll('.ksd-lib-pack'));
        if (!btns.length) return;
        const idx = btns.findIndex((b) => b.getAttribute('data-name') === hbLibPick);
        const next = btns[Math.max(0, Math.min(btns.length - 1, idx + dir))];
        if (!next || next.getAttribute('data-name') === hbLibPick) return;
        next.click();
        if (next.scrollIntoView) next.scrollIntoView({ block: 'nearest' });
    }

    function libEl() {
        let el = document.getElementById('ksd-lib');
        if (el) return el;
        el = document.createElement('div');
        el.id = 'ksd-lib';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.setAttribute('aria-label', '游戏库');
        el.tabIndex = -1;
        el.innerHTML = '<div class="ksd-lib-card">'
            + '<div class="ksd-lib-top">'
            + '<span class="ksd-lib-brand">' + KSD_ICO.brand + '<b class="ksd-lib-h">游戏库</b></span>'
            + '<button type="button" class="ksd-lib-chip" id="ksd-lib-c-total" data-lib="filter" data-f="all" title="查看全部"></button>'
            + '<span class="ksd-lib-chip" id="ksd-lib-c-got"></span>'
            + '<button type="button" class="ksd-lib-chip" id="ksd-lib-c-need" data-lib="chip-filter" data-f="need" title="筛选有未刮"></button>'
            + '<button type="button" class="ksd-lib-chip" id="ksd-lib-c-nokey" data-lib="chip-filter" data-f="nokey" title="筛选有缺Key"></button>'
            + '<span class="ksd-lib-gap"></span>'
            + '<span class="ksd-lib-search">' + KSD_ICO.search
            + '<input id="ksd-lib-q" type="search" placeholder="筛选包 / 游戏" autocomplete="off" spellcheck="false">'
            + '<button type="button" class="ksd-lib-qclr" id="ksd-lib-q-clr" data-lib="clear-q" title="清空" hidden>' + KSD_ICO.close + '</button>'
            + '<kbd class="ksd-kbd">/</kbd></span>'
            + '<button type="button" class="ksd-lib-ico" data-lib="more" title="更多" aria-label="更多">' + KSD_ICO.more + '</button>'
            + '<button type="button" class="ksd-lib-ico" data-lib="close" title="关闭" aria-label="关闭">' + KSD_ICO.close + '</button>'
            + '</div>'
            + '<div class="ksd-lib-split">'
            + '<aside class="ksd-lib-side">'
            + '<div class="ksd-lib-sideh"><span class="ksd-lib-shl">包 <em id="ksd-lib-packs-n">0</em></span>'
            + '<span class="ksd-lib-fseg" id="ksd-lib-fseg">'
            + '<button class="ksd-on" data-lib="filter" data-f="all">全部</button>'
            + '<button data-lib="filter" data-f="need">有未刮</button>'
            + '<button data-lib="filter" data-f="nokey">有缺Key</button>'
            + '</span></div>'
            + '<div class="ksd-lib-packs" id="ksd-lib-packs"></div>'
            + '<div class="ksd-lib-sidef">按首次扫描顺序 · ↑↓ 切换</div>'
            + '</aside>'
            + '<section class="ksd-lib-main">'
            + '<div class="ksd-lib-head"><b id="ksd-lib-title"></b><span id="ksd-lib-sub"></span></div>'
            + '<div class="ksd-lib-acts">'
            + '<button class="ksd-lib-primary" data-lib="reveal">一键刮Key</button>'
            + '<button data-lib="refresh">刷新</button>'
            + '<span class="ksd-lib-grp" id="ksd-lib-steam">'
            + '<span class="ksd-lib-sep"></span>'
            + '<span class="ksd-lib-lbl">Steam 激活</span>'
            + '<span class="ksd-lib-seg"><button data-lib="act-fresh">本次</button><button data-lib="act-all">整包</button></span>'
            + '</span>'
            + '<span class="ksd-lib-sep"></span>'
            + '<span class="ksd-lib-lbl">复制</span>'
            + '<span class="ksd-lib-seg"><button data-lib="copy-fresh">本次</button><button data-lib="copy-all">整包</button></span>'
            + '<span class="ksd-lib-gap"></span>'
            + '<button class="ksd-lib-ghost" data-lib="settings">' + KSD_ICO.gear + '设置</button>'
            + '</div>'
            + '<div class="ksd-prog" id="ksd-lib-prog"><i></i></div>'
            + '<div class="ksd-lib-status" id="ksd-lib-status"></div>'
            + '<div class="ksd-lib-list" id="ksd-lib-list"></div>'
            + '</section>'
            + '</div>'
            + '<div class="ksd-lib-menu" id="ksd-lib-menu" hidden>'
            + '<button data-lib="copy-lib">全部复制</button>'
            + '<button data-lib="reload-packs">重读所有包</button>'
            + '<button data-lib="reindex">重建列表索引</button>'
            + '<span class="ksd-menu-sep"></span>'
            + '<button class="ksd-menu-warn" data-lib="detail-all">全量详情扫描</button>'
            + '<button class="ksd-menu-warn" data-lib="reveal-all">全量刮Key</button>'
            + '</div>'
            + '</div>';

        el.addEventListener('compositionstart', (ev) => {
            if (ev.target && ev.target.id === 'ksd-lib-q') hbLibComposing = true;
        });
        el.addEventListener('compositionend', (ev) => {
            if (!ev.target || ev.target.id !== 'ksd-lib-q') return;
            hbLibComposing = false;
            hbLibQ = String(ev.target.value || '').trim();
            hbLibScheduleFilter();
        });
        el.addEventListener('input', (ev) => {
            if (!ev.target || ev.target.id !== 'ksd-lib-q' || hbLibComposing) return;
            hbLibQ = String(ev.target.value || '').trim();
            hbLibScheduleFilter();
        });
        el.addEventListener('click', (ev) => {
            if (ev.target === el) { closeLib(); return; }
            const btn = ev.target.closest ? ev.target.closest('[data-lib]') : null;
            if (!btn) {
                if (!ev.target.closest || !ev.target.closest('#ksd-lib-menu')) hbLibMenu(false);
                return;
            }
            ev.preventDefault();
            ev.stopPropagation();
            hbLibAct(btn.getAttribute('data-lib'), btn);
        });
        el.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape') {
                ev.preventDefault();
                const m = document.getElementById('ksd-lib-menu');
                if (m && !m.hidden) { hbLibMenu(false); return; }
                closeLib();
                return;
            }
            const inInput = ev.target && ev.target.id === 'ksd-lib-q';
            if ((ev.key === '/' && !inInput) || ((ev.ctrlKey || ev.metaKey) && String(ev.key).toLowerCase() === 'k')) {
                ev.preventDefault();
                const q = document.getElementById('ksd-lib-q');
                if (q) { q.focus(); q.select(); }
                return;
            }
            if (!inInput && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
                ev.preventDefault();
                hbLibStepPack(ev.key === 'ArrowDown' ? 1 : -1);
            }
        });
        document.body.appendChild(el);
        return el;
    }

    function hbLibMenu(show) {
        const m = document.getElementById('ksd-lib-menu');
        if (m) m.hidden = !show;
    }

    async function hbLibAct(act, btn) {
        const name = btn && btn.getAttribute('data-name');
        if (act === 'close') { closeLib(); return; }
        if (act === 'more') { hbLibMenu(document.getElementById('ksd-lib-menu').hidden); return; }
        if (act === 'clear-q') {
            hbLibQ = '';
            const q = document.getElementById('ksd-lib-q');
            if (q) { q.value = ''; q.focus(); }
            hbLibRender();
            return;
        }
        if (act === 'filter' || act === 'chip-filter') {
            const f = btn.getAttribute('data-f') || 'all';
            if (act === 'chip-filter' && hbLibFilter === f) hbLibFilter = 'all';
            else hbLibFilter = (f === 'need' || f === 'nokey') ? f : 'all';
            hbLibRender();
            return;
        }
        if (act === 'pack') {
            hbLibMenu(false);
            if (!name) return;
            hbLibPick = name;
            const b = hbLibIndex().byName.get(name);
            if (b && b.packId && !b.dd && !state.busy) {
                hbLibSyncRows();
                hbLibRender();
                await hbLibDetect(b);
            }
            hbLibSyncRows();
            hbLibRender();
            return;
        }
        if (act === 'copy-key') {
            const key = btn.getAttribute('data-key') || '';
            if (key) {
                copyToClipboard(key, '已复制 Key');
                const copyBtn = btn.tagName === 'BUTTON' ? btn : (btn.parentElement && btn.parentElement.querySelector('.ksd-lib-copy'));
                flashCopyBtn(copyBtn, '复制');
            }
            return;
        }
        hbLibMenu(false);
        if (act === 'settings') { openSettings(); return; }
        if (act === 'reload-packs') { await hbLibReloadPacks(); return; }
        if (!hbLibPick) { log('先选一个包'); return; }
        hbLibSyncRows();

        if (act === 'reveal') {
            if (state.busy) { log('已有任务在执行'); return; }
            if (!hbPurRevealStart()) return;
            libStart();
            const done = hbPurRevealRun();
            hbLibRender();
            try { await done; } finally { libDone('刮Key 完成'); }
            hbLibRender();
            return;
        }
        if (act === 'refresh') {
            libStart();
            try { await hbLibRefreshBundle(); } finally { libDone('刷新完成'); }
            hbLibRender();
            return;
        }
        if (act === 'act-fresh') {
            libStart();
            try { await doActivateSteam('fresh'); } finally { libDone('Steam 激活'); }
            hbLibRender();
            return;
        }
        if (act === 'act-all') {
            libStart();
            try { await doActivateSteam('all'); } finally { libDone('Steam 激活'); }
            hbLibRender();
            return;
        }
        if (act === 'copy-fresh') {
            const n = copyFresh();
            libSay(n ? ('已复制本次 ' + n + ' 个 Key') : '本次没有新刮到 Key');
            if (n) flashCopyBtn(btn, '本次');
            return;
        }
        if (act === 'copy-all') {
            const n = copyAllRevealed();
            libSay(n ? ('已复制整包 ' + n + ' 个 Key') : '这个包还没有已刮的 Key');
            if (n) flashCopyBtn(btn, '整包');
            return;
        }
        if (act === 'detail-all') {
            libStart();
            try { await hbLibQueue(); } finally { libDone('详情扫描'); }
            return;
        }
        if (act === 'reveal-all') {
            libStart();
            try { await hbLibRevealAll(); } finally { libDone('全量刮Key'); }
            return;
        }
        if (act === 'copy-lib') {
            const n = await hbLibCopyAll();
            libSay(n ? ('已复制全库 ' + n + ' 个 Key') : '全库还没有已刮的 Key');
            return;
        }
        if (act === 'reindex') { await hbLibScan({ full: true }); return; }
    }

    function openLib() {
        const el = libEl();
        const all = hbLibBundles();
        if (!hbLibPick || !all.some((b) => b.name === hbLibPick)) {
            hbLibPick = all[0] ? all[0].name : '';
        }
        el.classList.add('ksd-open');
        const q = document.getElementById('ksd-lib-q');
        if (q) q.value = hbLibQ;
        libSay('');
        hbLibRender();
        if (hbPur.needFull) setStatus('缓存待重建 · 点「扫描」');
        try { el.focus({ preventScroll: true }); } catch (e) {}
    }

    function closeLib() {
        const el = document.getElementById('ksd-lib');
        if (el) el.classList.remove('ksd-open');
        hbLibMenu(false);
    }

    const DIG_REVEAL_HREF = 'javascript:revealKey(';
    const DIG_REVEAL_TIMEOUT = 10000;
    const DIG_REVEAL_STEP = 150;
    const DIG_PLACEHOLDER_RE = /^(?:-+|–|—|n\/?a|none|null|no ?key|sold ?out|expired|used)$/i;
    const DIG_HEAD_RE = /^(?:no\.?|source\/?note|game ?title|publisher|key|cards|status|redeem key)$/i;

    function digTable(root) {
        const doc = root || document;
        const sels = [
            'a[href^="' + DIG_REVEAL_HREF + '"]',
            'a[href*="account_buyback_"]',
            'a[href*="registerkey?key="]'
        ];
        for (const sel of sels) {
            const a = doc.querySelector(sel);
            const t = a && a.closest('table');
            if (t) return t;
        }
        for (const t of Array.from(doc.querySelectorAll('table'))) {
            if (/game ?title/i.test(t.textContent || '')) return t;
        }
        return null;
    }

    function digColumns(table) {
        const head = table ? (table.querySelector('thead tr') || table.rows[0]) : null;
        const txt = head ? Array.from(head.children).map((c) => String(c.textContent || '').trim().toLowerCase()) : [];
        const at = (re, dflt) => {
            const i = txt.findIndex((t) => re.test(t));
            return i < 0 ? dflt : i;
        };
        const exact = txt.indexOf('key');
        return {
            name: at(/game ?title|^title$|^game$/, 2),
            bundle: at(/source|bundle|note/, 1),
            key: exact >= 0 ? exact : at(/^key\b/, 4),
        };
    }

    function digCellText(tr, i) {
        const c = (tr && tr.children) ? tr.children[i] : null;
        return c ? String(c.textContent || '').trim() : '';
    }

    function digKeyFromCell(text) {
        const t = String(text || '').trim();
        if (!t || /reveal/i.test(t)) return '';
        if (DIG_PLACEHOLDER_RE.test(t)) return '';
        if (!/[A-Za-z0-9]{4}/.test(t)) return '';
        return looksLikeKey(t) ? t : '';
    }

    function digKeyFromRow(tr) {
        const a = tr.querySelector('a[href*="registerkey?key="]');
        if (!a) return '';
        const m = /[?&]key=([^&#]+)/.exec(String(a.getAttribute('href') || ''));
        if (!m) return '';
        let k = m[1];
        try { k = decodeURIComponent(k); } catch (e) {}
        k = String(k).trim();
        return looksLikeKey(k) ? k : '';
    }

    function digRowKey(tr) {
        return digKeyFromRow(tr) || digKeyFromCell(digCellText(tr, digColumns(tr.closest('table')).key));
    }

    function digReadRows(root) {
        const table = digTable(root);
        if (!table) return [];
        const cols = digColumns(table);
        const rows = [];
        for (const tr of Array.from(table.querySelectorAll('tr'))) {
            if (tr.querySelector('th')) continue;
            const name = digCellText(tr, cols.name);
            if (!name || DIG_HEAD_RE.test(name)) continue;
            const reveal = tr.querySelector('a[href^="' + DIG_REVEAL_HREF + '"]');
            const key = reveal ? '' : digRowKey(tr);
            const bundle = digCellText(tr, cols.bundle) || 'DailyIndieGame';
            rows.push({
                name: name,
                orderId: bundle,
                orderName: bundle,
                key: key,
                type: 'dig',
                redeemable: !!(reveal || key),
                skipReason: (reveal || key) ? '' : '无 Key',
            });
        }
        return rows;
    }

    function digFindRow(name) {
        const table = digTable();
        if (!table) return null;
        const cols = digColumns(table);
        let near = null;
        for (const tr of Array.from(table.querySelectorAll('tr'))) {
            if (tr.querySelector('th')) continue;
            const n = digCellText(tr, cols.name);
            if (!n || DIG_HEAD_RE.test(n)) continue;
            if (n === name) return tr;
            if (!near && (n.indexOf(name) >= 0 || name.indexOf(n) >= 0)) near = tr;
        }
        return near;
    }

    function digTriggerReveal(a) {
        const m = /revealKey\(\s*([^,]*?)\s*,\s*([^)]*?)\s*\)/.exec(String(a.getAttribute('href') || ''));
        const fn = W.revealKey;
        if (m && typeof fn === 'function') {
            fn(Number(m[1]), Number(m[2]));
            return;
        }
        try { a.click(); } catch (e) {}
    }

    async function digWaitKey(tr, cell, before) {
        const deadline = Date.now() + DIG_REVEAL_TIMEOUT;
        while (Date.now() < deadline) {
            const k = digRowKey(tr);
            if (k) return k;
            const now = cell ? String(cell.textContent || '').trim() : '';
            if (now && now !== before) {
                const t = digKeyFromCell(now);
                if (t) return t;
            }
            await sleep(DIG_REVEAL_STEP);
        }
        throw new Error('页面没有出现 Key，可能未登录或该 Key 已失效');
    }

    const DIG_CARRY_KEY = 'ksd_dig_carry';
    const DIG_CARRY_TTL = 600000;
    const digCarryEmpty = () => ({ rows: [], fresh: [], next: '', at: 0 });
    let digCarry = digCarryEmpty();

    function digCarryLoad() {
        if (SITE.id !== 'dig') return;
        let v = null;
        try { v = JSON.parse(gmGet(DIG_CARRY_KEY, '') || 'null'); } catch (e) { v = null; }
        digCarry = (v && typeof v === 'object') ? v : digCarryEmpty();
        if (!Array.isArray(digCarry.rows)) digCarry.rows = [];
        if (!Array.isArray(digCarry.fresh)) digCarry.fresh = [];
        if (!digCarry.rows.length && digCarry.fresh.length) digCarry.rows = digCarry.fresh.slice();
        if (typeof digCarry.next !== 'string') digCarry.next = '';
        if (!digCarry.next && !digCarry.rows.length) digCarry = digCarryEmpty();
        if (Date.now() - Number(digCarry.at || 0) > DIG_CARRY_TTL) digCarry = digCarryEmpty();
    }

    function digCarrySave() {
        if (SITE.id !== 'dig') return;
        try { gmSet(DIG_CARRY_KEY, JSON.stringify(digCarry)); } catch (e) {}
    }

    function digCarryClear() {
        digCarry = digCarryEmpty();
        digCarrySave();
    }

    function digCarryMerge(rows) {
        if (SITE.id !== 'dig' || !Array.isArray(rows) || !rows.length) return 0;
        const seen = new Set(digCarry.rows.map(rowKey));
        let added = 0;
        for (const r of rows) {
            if (!r.key) continue;
            const k = rowKey(r);
            if (seen.has(k)) continue;
            seen.add(k);
            digCarry.rows.push({
                name: r.name, orderId: r.orderId, orderName: r.orderName,
                key: r.key, type: 'dig', redeemable: true, skipReason: '',
            });
            added++;
        }
        if (added) { digCarry.at = Date.now(); digCarrySave(); }
        return added;
    }

    function digCarried() {
        if (SITE.id !== 'dig' || state.scope !== 'all') return [];
        return Array.isArray(digCarry.rows) ? digCarry.rows : [];
    }

    function digPathOf(href) {
        try { return new URL(href, location.href).pathname; } catch (e) { return String(href || ''); }
    }

    function digPageOffset(p) {
        const m = /account_page_(\d+)_/i.exec(String(p || ''));
        return m ? Number(m[1]) : 0;
    }

    function digIsFirstPage() {
        return digPageOffset(location.pathname) === 0;
    }

    function digOnTargetPage() {
        if (!digCarry.next) return false;
        if (digCarry.next === location.pathname) return true;
        const off = digPageOffset(digCarry.next);
        return off > 0 && off === digPageOffset(location.pathname);
    }

    let digScanRun = false;
    let digScanAbort = false;

    function digPageLinks(root) {
        const map = new Map();
        for (const a of Array.from((root || document).querySelectorAll('a[href]'))) {
            const href = String(a.getAttribute('href') || '').trim();
            if (!href) continue;
            const path = digPathOf(href);
            if (!/^\/?account_page_\d+_[^/?#]+\.html$/i.test(path)) continue;
            const off = digPageOffset(path);
            if (!map.has(off)) map.set(off, href);
        }
        return map;
    }

    async function digFetchPage(href) {
        const url = new URL(href, location.href).href;
        const doFetch = (typeof W.fetch === 'function') ? W.fetch : fetch;
        const res = await doFetch.call(W, url, { credentials: 'include', cache: 'no-store' });
        if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : 0));
        const html = await res.text();
        if (!html || html.charAt(0) === '{') return null;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        if (!digTable(doc)) return null;
        return { rows: digReadRows(doc), links: digPageLinks(doc) };
    }

    async function digReadAllRows() {
        const curOff = digPageOffset(location.pathname);
        const curRows = digReadRows(document);
        const pages = digPageLinks(document);
        if (!pages.has(curOff)) pages.set(curOff, location.pathname);
        if (pages.size <= 1) return curRows;

        const epoch = routeEpoch;
        const byPage = new Map([[curOff, curRows]]);
        const visited = new Set([curOff]);
        let fail = 0;
        let done = 1;
        digScanRun = true;
        digScanAbort = false;
        try {
            while (!digScanAbort && epoch === routeEpoch && visited.size < 200) {
                const nextOff = Array.from(pages.keys())
                    .filter((o) => !visited.has(o))
                    .sort((a, b) => a - b)[0];
                if (nextOff === undefined) break;
                visited.add(nextOff);
                setStatus('扫描 ' + done + '/' + pages.size + ' 页');
                try {
                    const got = await digFetchPage(pages.get(nextOff));
                    if (epoch !== routeEpoch) return [];
                    if (got) {
                        byPage.set(nextOff, got.rows);
                        for (const [k, v] of got.links) {
                            if (!pages.has(k) && pages.size < 200) pages.set(k, v);
                        }
                    } else {
                        fail++;
                    }
                } catch (e) {
                    if (epoch !== routeEpoch) return [];
                    fail++;
                }
                done++;
                setStatus('扫描 ' + done + '/' + pages.size + ' 页');
                if (pages.size > visited.size) await sleep(CONFIG.fetchDelay);
            }
        } finally {
            digScanRun = false;
        }
        if (epoch !== routeEpoch) return [];
        const merged = [];
        const seen = new Set();
        const offs = Array.from(byPage.keys()).sort((a, b) => a - b);
        for (const o of offs) {
            for (const r of byPage.get(o) || []) {
                const k = rowKey(r);
                if (seen.has(k)) continue;
                seen.add(k);
                merged.push(r);
            }
        }
        if (fail) log('共扫描 ' + byPage.size + ' 页，' + fail + ' 页未读到');
        return merged;
    }

    function digNextPage() {
        const cur = digPageOffset(location.pathname);
        let best = '', bestOff = Infinity;
        for (const a of Array.from(document.querySelectorAll('a[href]'))) {
            const href = String(a.getAttribute('href') || '').trim();
            const path = digPathOf(href);
            if (!/^\/?account_page_[A-Za-z0-9_]+\.html$/i.test(path)) continue;
            if (!/^\d+$/.test(String(a.textContent || '').trim())) continue;
            const off = digPageOffset(path);
            if (off > cur && off < bestOff) { best = href; bestOff = off; }
        }
        return best;
    }

    const DIG = {
        id: 'dig',
        dom: true,
        api: {},

        getRoute() {
            const p = location.pathname.replace(/\/+$/, '');
            if (/^\/account_page(?:[._][^/]*)?\.html$/i.test(p)) return { type: 'list' };
            return { type: 'other' };
        },

        routeUiKey(route) {
            return route.type + ':' + location.pathname + location.search;
        },

        routeKey(route) {
            return route.type + ':' + location.pathname + location.search;
        },

        showScope: () => true,
        defaultScope: () => 'all',
        redeemDelay: () => CONFIG.digRevealDelay,

        readRows: () => (state.scope === 'all' ? digReadAllRows() : digReadRows(document)),

        orderUrl: () => location.origin + '/account_page.html',

        async redeemRow(row) {
            const tr = digFindRow(row.name);
            if (!tr) throw new Error('页面上找不到该条目，请重新扫描');
            const reveal = tr.querySelector('a[href^="' + DIG_REVEAL_HREF + '"]');
            if (!reveal) {
                const k = digRowKey(tr);
                if (k) return k;
                throw new Error('该条目没有 Reveal 按钮');
            }
            const cell = tr.children[digColumns(tr.closest('table')).key] || null;
            const before = cell ? String(cell.textContent || '').trim() : '';
            digTriggerReveal(reveal);
            return await digWaitKey(tr, cell, before);
        },
    };

    const SITE = /(^|\.)humblebundle\.com$/.test(location.hostname) ? HUMBLE
        : /(^|\.)dailyindiegame\.com$/.test(location.hostname) ? DIG
            : FANATICAL;
    const API = SITE.api;

    function siteEnabled() {
        if (SITE.id === 'humble') return CONFIG.enableHumble;
        if (SITE.id === 'dig') return CONFIG.enableDig;
        return CONFIG.enableFanatical;
    }

    function getRoute() { return SITE.getRoute(); }
    function routeUiKey(route) { return SITE.routeUiKey(route); }
    function routeKey(route) { return SITE.routeKey(route); }

    function autoDetailRoute(route) {
        return siteEnabled() && route.type === 'detail' && SITE.id === 'humble' && !hbNewSite() && CONFIG.autoScanDetail;
    }

    function normalizeType(game, parentType) {
        const t = (game && game.type) || parentType || '';
        return String(t).toLowerCase();
    }

    function isNoKeyType(type) {
        return CONFIG.noKeyTypes.indexOf(String(type || '').toLowerCase()) >= 0;
    }

    function extractRows(order) { return SITE.extractRows(order); }

    function extractOrderIdsFromDom() { return SITE.extractIdsFromDom(); }

    async function resolveOrderIds(route, scope) {
        if (scope !== 'all') {
            if (route.type === 'detail') return [route.orderId];
            const domIds = extractOrderIdsFromDom();
            if (domIds.length) return domIds;
        }
        return await SITE.listOrderIds();
    }

    const BTN_TEXT = (b) => ((b.textContent || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('title') || '')).trim();
    const NOT_REVEAL_RE = /download|下载|pdf|帮助|help|支持|support|优惠券|優惠券|折扣|coupon|voucher|redeem on|在\s*steam|copy|复制|複製/i;
    const REVEAL_RE = /reveal|显示|揭示|获取|獲取|密钥|密鑰/i;

    function pickRevealButton(kc) {
        const cands = Array.from(kc.querySelectorAll('button')).filter((b) => {
            if (b.closest('.download-buttons-container, .download-button, .download-button-container, .support-review-container, .dropdown-menu, .dropdown-item')) return false;
            return !NOT_REVEAL_RE.test(BTN_TEXT(b));
        });
        return cands.find((b) => REVEAL_RE.test(BTN_TEXT(b))) || cands[0] || null;
    }

    function collectRevealButtons() {
        const out = [];
        for (const kc of Array.from(document.querySelectorAll('.key-container'))) {
            const input = kc.querySelector('input.key-input-field, input[aria-label="reveal-key"], input[aria-label*="key" i]');
            if (input && String(input.value || '').trim()) continue;
            const btn = pickRevealButton(kc);
            if (btn) out.push(btn);
        }
        return out;
    }

    function markNonKeyRowsFromDom() {
        const marks = [];
        for (const kc of Array.from(document.querySelectorAll('.key-container'))) {
            const input = kc.querySelector('input.key-input-field, input[aria-label="reveal-key"], input[aria-label*="key" i]');
            if (input && String(input.value || '').trim()) continue;
            const isVoucher = !!kc.querySelector('.key-deadline-text');
            if (!isVoucher && pickRevealButton(kc)) continue;
            const host = kc.closest('article, .order-item-details-container') || kc.parentElement;
            const nameEl = host && host.querySelector('.game-name, h4, h3');
            const nm = nameEl ? String(nameEl.textContent || '').trim() : '';
            if (nm) marks.push({ name: nm, reason: isVoucher ? '优惠券' : '页面无 Reveal 按钮' });
        }
        if (!marks.length) return 0;

        let marked = 0;
        for (const r of state.rows) {
            if (r.redeemable === false || r.key) continue;
            if (r.name.length < 4) continue;
            const hit = marks.find((m) => m.name === r.name || m.name.indexOf(r.name) >= 0 || r.name.indexOf(m.name) >= 0);
            if (hit) {
                r.redeemable = false;
                r.skipReason = hit.reason;
                marked++;
            }
        }
        return marked;
    }

    function fillKeysFromDom() {
        const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();
        const byName = new Map();
        const entries = [];
        for (const kc of Array.from(document.querySelectorAll('.key-container'))) {
            const input = kc.querySelector('input.key-input-field, input[aria-label="reveal-key"], input[aria-label*="key" i], input[readonly], input[type="text"]');
            const val = input ? String(input.value || '').trim() : '';
            if (!val || !looksLikeKey(val)) continue;
            const host = kc.closest('article, .order-item-details-container') || kc.parentElement;
            const nameEl = host && host.querySelector('.game-name, h4, h3');
            const nm = norm(nameEl && nameEl.textContent);
            if (!nm) continue;
            if (!byName.has(nm)) byName.set(nm, []);
            byName.get(nm).push(val);
            entries.push({ name: nm, key: val });
        }
        if (!entries.length) return 0;
        const used = new Set(state.rows.map((r) => r.key).filter(Boolean));
        let filled = 0;
        for (const r of state.rows) {
            if (r.redeemable === false || r.key) continue;
            const rn = norm(r.name);
            const exact = byName.get(rn);
            let hit = exact ? exact.find((k) => !used.has(k)) : '';
            if (!hit && rn.length >= 4) {
                const fuzzy = entries.find((e) => !used.has(e.key) && (e.name.indexOf(rn) >= 0 || rn.indexOf(e.name) >= 0));
                if (fuzzy) hit = fuzzy.key;
            }
            if (!hit) continue;
            r.key = hit;
            used.add(hit);
            filled++;
        }
        return filled;
    }

    const state = {
        rows: [],
        freshRows: [],
        scope: 'page',
        scannedScope: '',
        scannedRoute: '',
        scannedHref: '',
        uiRoute: '',
        busy: false,
        logs: [],
        lastLog: '',
        authMissing: false,
        authWarned: false,
    };

    let panelKind = '';
    let panelMode = 'cards';
    let panelLogsOpen = false;
    let lastDetailText = null;
    let lastCardsSig = '';
    let routeEpoch = 0;
    const choiceDone = new Set();

    function resetForRoute(route) {
        routeEpoch++;
        state.rows = [];
        state.freshRows = [];
        state.scope = SITE.defaultScope(route);
        state.scannedScope = '';
        state.scannedRoute = '';
        state.scannedHref = '';
        state.logs = [];
        state.authWarned = false;
        lastDetailText = null;
        lastCardsSig = '';
        panelLogsOpen = false;
        choiceDone.clear();
        clearLog();
        const st = document.getElementById('ksd-status');
        if (st) st.textContent = '';
    }

    function log(msg) {
        const line = '[' + new Date().toLocaleTimeString() + '] ' + msg;
        state.logs.push(line);
        if (state.logs.length > 300) state.logs.shift();
        renderDetail();
        state.lastLog = msg;
        const el = document.getElementById('ksd-log');
        if (el) { el.textContent = msg; el.hidden = false; }
    }

    function restoreLog() {
        const el = document.getElementById('ksd-log');
        if (el && state.lastLog) { el.textContent = state.lastLog; el.hidden = false; }
    }

    function clearLog() {
        state.lastLog = '';
        const el = document.getElementById('ksd-log');
        if (el) { el.textContent = ''; el.hidden = true; }
    }

    async function scanRows(route) {
        const epoch = routeEpoch;

        if (SITE.readRows) {
            const domRows = await SITE.readRows(route);
            if (epoch !== routeEpoch) return false;
            if (domRows) {
                if (!domRows.length) { log('页面上没有找到 Key 条目'); return false; }
                state.rows = domRows;
                state.scannedScope = state.scope;
                state.scannedRoute = routeKey(route);
                return true;
            }
        }

        const ids = await resolveOrderIds(route, state.scope);
        if (epoch !== routeEpoch) return false;
        if (!ids.length) { log('没有找到任何订单'); return false; }

        const rows = [];
        for (let i = 0; i < ids.length; i++) {
            if (epoch !== routeEpoch) return false;
            setStatus('扫描 ' + (i + 1) + '/' + ids.length);
            try {
                const order = await apiFetch(API.detail(ids[i]));
                rows.push.apply(rows, extractRows(order));
            } catch (e) {
                if (epoch !== routeEpoch) return false;
                log('订单 ' + ids[i] + ' 读取失败：' + e.message);
            }
            if (i < ids.length - 1) await sleep(CONFIG.fetchDelay);
        }
        if (epoch !== routeEpoch) return false;

        state.rows = rows;
        if (SITE.dom && route.type === 'detail') {
            markNonKeyRowsFromDom();
            fillKeysFromDom();
        }
        state.scannedScope = state.scope;
        state.scannedRoute = routeKey(route);
        return true;
    }

    function cacheFresh(route) {
        return state.rows.length > 0
            && state.scannedScope === state.scope
            && state.scannedRoute === routeKey(route);
    }

    function scanSummary() {
        return '扫描完成：已刮 ' + revealedCount() + '/' + revealableRows().length + ' 个'
            + (skippedRows().length ? '，跳过 ' + skippedRows().length + ' 个' : '');
    }

    async function doScan() {
        if (hbLibQueueRun || hbLibRun) { hbLibAbort = true; setStatus('正在停止'); log('正在停止当前任务'); return; }
        if (hbPurRun) { hbPurAbort = true; setStatus('正在停止'); log('正在停止当前任务'); return; }
        if (digScanRun) { digScanAbort = true; setStatus('正在停止'); log('正在停止当前任务'); return; }
        if (state.busy) { log('已有任务在执行，请稍候'); return; }
        const route = getRoute();
        if (route.type === 'other') return;
        if (SITE.id === 'humble' && hbNewSite() && route.type === 'list') {
            await hbLibScan();
            return;
        }
        if (SITE.id === 'humble' && hbNewSite() && route.type === 'group') {
            state.busy = true;
            try {
                const items = await hbPackLoad();
                if (!items.length) { log('这个包没有读到条目'); return; }
                log('扫描完成：已刮 ' + items.filter((it) => it.key).length + '/' + items.length + ' 个');
            } finally {
                state.busy = false;
                renderStatus();
                renderDetail();
                syncInlineKeys();
            }
            return;
        }

        state.busy = true;
        try {
            if (!(await scanRows(route))) return;
            log(scanSummary());
        } catch (e) {
            log('扫描失败：' + e.message);
        } finally {
            state.busy = false;
            renderStatus();
            renderDetail();
            syncInlineKeys();
        }
    }

    async function redeemPendingViaApi(epoch) {
        if (epoch === undefined) epoch = routeEpoch;
        const pending = pendingRows();
        if (!pending.length) { log('没有待刮的 Key'); return; }

        let ok = 0, fail = 0;
        for (let i = 0; i < pending.length; i++) {
            if (epoch !== routeEpoch) return;
            const row = pending[i];
            setStatus('刮取 ' + (i + 1) + '/' + pending.length + ' · ' + row.name.slice(0, 20));
            try {
                const key = await SITE.redeemRow(row);
                if (epoch !== routeEpoch) return;
                row.key = key;
                state.freshRows.push(row);
                if (SITE.id === 'dig' && state.scope === 'all') {
                    digCarry.fresh.push(row);
                    digCarry.at = Date.now();
                    digCarrySave();
                }
                ok++;
                renderStatus();
                renderDetail();
                syncInlineKeys();
            } catch (e) {
                if (epoch !== routeEpoch) return;
                fail++;
                log('刮取失败：' + row.name + ' · ' + e.message);
            }
            if (i < pending.length - 1) await sleep(SITE.redeemDelay());
        }
        log('刮取完成：成功 ' + ok + ' 个' + (fail ? '，失败 ' + fail + ' 个' : ''));
    }

    function syncDomKeysLive(hadKey) {
        const added = fillKeysFromDom();
        if (!added) return 0;
        state.freshRows = state.rows.filter((r) => r.key && !hadKey.has(rowKey(r)));
        renderStatus();
        renderDetail();
        return added;
    }

    async function syncOrderAfterDomReveal(route, epoch, hadKey, clickedCount) {
        const expected = Math.min(revealableRows().length, hadKey.size + clickedCount);
        const fast = CONFIG.domRevealWait < 100;
        const pollMs = fast ? Math.max(20, CONFIG.domRevealWait) : Math.max(350, Math.min(CONFIG.domRevealWait, 800));
        const domStepMs = fast ? 20 : 150;
        const stallMs = fast ? Math.max(60, CONFIG.domRevealWait * 3) : Math.max(3000, CONFIG.domRevealWait * 4);
        const maxMs = fast ? Math.max(300, clickedCount * 100) : Math.max(10000, Math.min(45000, clickedCount * 2000));

        const startedAt = Date.now();
        let lastProgressAt = startedAt;
        let lastDomRemain = clickedCount;
        let lastGot = revealedCount();
        let domActive = lastGot > hadKey.size;

        while (epoch === routeEpoch) {
            const added = syncDomKeysLive(hadKey);
            const domRemain = collectRevealButtons().length;
            const now = Date.now();
            if (added > 0 || domRemain < lastDomRemain) {
                domActive = true;
                lastDomRemain = Math.min(lastDomRemain, domRemain);
                lastProgressAt = now;
            }
            const got = revealedCount();
            if (got > lastGot) {
                lastGot = got;
                lastProgressAt = now;
            }
            if (pendingRows().length === 0 || got >= expected) break;
            if (domRemain === 0) break;
            if (!domActive && now - startedAt >= CONFIG.domRevealWait) break;
            if (now - startedAt >= maxMs || now - lastProgressAt >= stallMs) break;
            setStatus('刮取 ' + Math.max(got - hadKey.size, clickedCount - domRemain) + '/' + clickedCount + '…');
            await sleep(domStepMs);
        }
        if (epoch !== routeEpoch) return;

        let apiStallAt = Date.now();
        while (epoch === routeEpoch) {
            const order = await apiFetch(API.detail(route.orderId));
            if (epoch !== routeEpoch) return;
            state.rows = extractRows(order);
            markNonKeyRowsFromDom();
            fillKeysFromDom();
            state.scannedScope = state.scope;
            state.scannedRoute = routeKey(route);
            state.freshRows = state.rows.filter((r) => r.key && !hadKey.has(rowKey(r)));

            const got = revealedCount();
            const pending = pendingRows().length;
            renderStatus();
            renderDetail();

            if (pending === 0 || got >= expected) break;

            const now = Date.now();
            const curDomRemain = collectRevealButtons().length;
            if (got > lastGot || curDomRemain < lastDomRemain) {
                lastGot = got;
                lastDomRemain = Math.min(lastDomRemain, curDomRemain);
                apiStallAt = now;
            }
            if (now - startedAt >= maxMs || now - apiStallAt >= stallMs) break;

            setStatus('同步已刮 Key ' + got + '/' + revealableRows().length + '…');
            await sleep(pollMs);
        }
    }

    async function doRedeem() {
        if (hbPurRun) { hbPurAbort = true; setStatus('正在停止'); log('正在停止当前任务'); return; }
        if (state.busy) { log('已有任务在执行，请稍候'); return; }
        const epoch = routeEpoch;
        const route = getRoute();
        if (route.type === 'other') return;
        if (SITE.id === 'humble' && hbNewSite() && route.type === 'list') {
            if (hbPurRun) { hbPurAbort = true; setStatus('正在停止'); return; }
            if (hbPur.mode !== 'reveal') {
                if (!state.rows.length && hbPur.pick.length) hbPurShow(hbPur.pick);
                if (!state.rows.length) { log('请先点「扫描」收集条目并选择包'); return; }
                if (!hbPurRevealStart()) return;
            }
            await hbPurRevealRun();
            return;
        }

        const resuming = SITE.id === 'dig' && digOnTargetPage();
        if (SITE.id === 'dig') {
            if (resuming) {
                digCarry.next = '';
                digCarrySave();
            } else if (digIsFirstPage()) {
                digCarryClear();
            } else {
                digCarry.fresh = [];
            }
        }

        state.busy = true;
        state.freshRows = SITE.id === 'dig' ? digCarry.fresh.slice() : [];
        choiceDone.clear();
        let paging = false;
        try {
            if (SITE.id === 'dig') {
                const domRows = digReadRows(document);
                if (!domRows.length) { log('页面上没有找到 Key 条目'); return; }
                state.rows = domRows;
                state.scannedScope = state.scope;
                state.scannedRoute = routeKey(route);
            } else if (!cacheFresh(route) && !(await scanRows(route))) {
                return;
            }
            if (epoch !== routeEpoch) return;
            renderStatus();
            renderDetail();

            if (SITE.dom && route.type === 'detail' && state.scope === 'page') {
                const btns = collectRevealButtons();
                if (btns.length) {
                    const hadKey = new Set(state.rows.filter((r) => r.key).map(rowKey));
                    log('点击页面 Reveal 按钮 ' + btns.length + ' 个…');
                    for (let i = 0; i < btns.length; i++) {
                        if (epoch !== routeEpoch) return;
                        setStatus('点击 Reveal ' + (i + 1) + '/' + btns.length + '…');
                        try { btns[i].click(); } catch (e) {}
                        syncDomKeysLive(hadKey);
                        if (i < btns.length - 1) await sleep(60);
                    }
                    await syncOrderAfterDomReveal(route, epoch, hadKey, btns.length);
                    if (epoch !== routeEpoch) return;
                    log(scanSummary());
                    return;
                }
                log('页面上未找到 Reveal 按钮，改用接口方式');
            }

            await redeemPendingViaApi();
            if (SITE.id === 'dig') digCarryMerge(state.rows);

            if (SITE.id === 'dig' && state.scope === 'all') {
                const next = digNextPage();
                if (next) {
                    paging = true;
                    digCarry.next = digPathOf(next);
                    digCarry.at = Date.now();
                    digCarrySave();
                    log('本页刮完，继续下一页…');
                    setStatus('正在翻页…');
                    setTimeout(() => { try { location.href = next; } catch (e) {} }, 600);
                    return;
                }
                digCarry.next = '';
                digCarry.at = Date.now();
                digCarrySave();
                log('已翻完所有分页，共 ' + digCarry.rows.length + ' 个');
            }
        } catch (e) {
            log('刮取失败：' + e.message);
        } finally {
            state.busy = false;
            renderStatus();
            renderDetail();
            syncInlineKeys();
            if (!paging && epoch === routeEpoch) afterCollect();
        }
    }

    function digResume() {
        if (SITE.id !== 'dig') return;
        if (!digOnTargetPage()) return;
        const epoch = routeEpoch;
        setTimeout(() => {
            if (epoch === routeEpoch && !state.busy) doRedeem();
        }, 600);
    }

    async function doActivateSteam(scope) {
        if (state.busy) { log('已有任务在执行，请稍候'); return; }
        if (!CONFIG.enableSteamActivate) { log('Steam 批量激活已在设置里关闭'); return; }

        const all = scope === 'all';
        const list = all ? revealedRows() : freshRevealed();
        if (!list.length) { log(all ? '没有已刮到的 Key 可激活' : '本次没有新刮到 Key'); return; }

        const batch = {};
        const queue = list.filter((r) => {
            if (!r.key || batch[r.key]) return false;
            batch[r.key] = 1;
            return true;
        });
        const skipped = list.length - queue.length;
        if (!queue.length) { log('没有可激活的 Key'); return; }

        state.busy = true;
        try {
            if (!await askConfirm('将激活 ' + queue.length + ' 个 Key，此操作不可撤销。')) {
                log('已取消 Steam 激活');
                return;
            }
            setStatus('读取 Steam 登录态…');
            await STEAM.ensureSessionId(false);
            if (skipped) log('跳过重复 ' + skipped + ' 个');

            let ok = 0, fail = 0;
            for (let i = 0; i < queue.length; i++) {
                const row = queue[i];
                setStatus('激活 ' + (i + 1) + '/' + queue.length + ' · ' + row.name.slice(0, 20));
                try {
                    const r = await STEAM.activateOne(row.key);
                    const good = r.json.success === 1;
                    if (good) ok++; else fail++;
                    libNote(row.orderId, good ? '已激活' : '激活失败', good ? 'ok' : 'bad');
                    libHit(row.orderId, good ? 'ok' : 'fail', good ? '' : '激活失败');
                    log(row.name + ' · ' + r.text);
                } catch (e) {
                    fail++;
                    libNote(row.orderId, '激活失败', 'bad');
                    libHit(row.orderId, 'fail', '激活失败');
                    log('激活失败：' + row.name + ' · ' + e.message);
                }
                if (i < queue.length - 1) await sleep(CONFIG.steamActivateDelay);
            }
            log('Steam 激活完成：成功 ' + ok + ' 个' + (fail ? '，失败 ' + fail + ' 个' : ''));
        } catch (e) {
            log('Steam 激活失败：' + e.message);
        } finally {
            state.busy = false;
            renderStatus();
            renderDetail();
        }
    }

    function revealableRows() {
        const rows = state.rows.filter((r) => r.redeemable !== false);
        const extra = digCarried();
        if (!extra.length) return rows;
        const seen = new Set(rows.map(rowKey));
        for (const r of extra) {
            const k = rowKey(r);
            if (seen.has(k)) continue;
            seen.add(k);
            rows.push(r);
        }
        return rows;
    }
    function skippedRows() {
        return state.rows.filter((r) => r.redeemable === false
            && !(r.raw && r.raw.park === 'claim'));
    }
    function claimRows() {
        return state.rows.filter((r) => !r.key && r.raw && r.raw.park === 'claim');
    }
    function pendingRows() { return revealableRows().filter((r) => !r.key); }
    function revealedCount() { return revealableRows().filter((r) => !!r.key).length; }
    const rowKey = (r) => r.orderId + '\u0000' + (r.group || '') + '\u0000' + r.name;

    function orderUrl(orderId) { return SITE.orderUrl(orderId); }

    function groupBy(rows, keyOf) {
        const map = new Map();
        for (const r of rows) {
            const k = keyOf(r);
            if (!map.has(k)) map.set(k, []);
            map.get(k).push(r);
        }
        return map;
    }

    const copyGroupOf = (r) => (r.raw && r.raw.hbNew ? (r.orderName || r.orderId) : r.orderId);

    function buildRowsText(rows) {
        const out = [];
        for (const [orderId, list] of groupBy(rows, copyGroupOf)) {
            out.push('# ' + (list[0].orderName || orderId));
            for (const r of list) out.push(r.name + ': ' + (r.key || ''));
            out.push('');
        }
        return out.join('\n').trim();
    }

    function buildPendingText() {
        const pending = pendingRows();
        if (!pending.length) return '';
        const out = ['待刮 ' + pending.length + ' 个'];
        for (const [orderId, list] of groupBy(pending, copyGroupOf)) {
            out.push('');
            out.push('# ' + (list[0].orderName || orderId));
            const hrefs = list.map((r) => {
                const href = (r.raw && r.raw.href) || '';
                if (href) return location.origin + href;
                return r.skipReason === HB_NOKEY_NOTE ? '' : orderUrl(orderId);
            });
            const real = hrefs.filter((h) => !!h);
            const one = real.length > 0 && real.length === hrefs.length
                && real.every((h) => h === real[0]);
            if (one) out.push(real[0]);
            for (let i = 0; i < list.length; i++) {
                const r = list[i];
                out.push('  ' + r.name
                    + (one || !hrefs[i] ? '' : '  ' + hrefs[i])
                    + (r.skipReason === HB_NOKEY_NOTE ? '  ·  ' + HB_NOKEY_NOTE : ''));
            }
        }
        return out.join('\n');
    }

    function revealedRows() { return revealableRows().filter((r) => !!r.key); }
    function freshRevealed() {
        const s = new Set(state.freshRows.map(rowKey));
        return revealedRows().filter((r) => s.has(rowKey(r)));
    }
    function olderRevealed() {
        const s = new Set(state.freshRows.map(rowKey));
        return revealedRows().filter((r) => !s.has(rowKey(r)));
    }

    function buildDetailText() {
        const parts = [];
        const pending = buildPendingText();
        if (pending) parts.push(pending);

        const claims = claimRows();
        if (claims.length) {
            parts.push('待领取 ' + claims.length + ' 个\n\n' + claims.map((r) => {
                const href = (r.raw && r.raw.href) || ('/home/library/content/' + r.orderId);
                return r.name + '  ·  ' + (r.orderName || '') + '\n' + location.origin + href;
            }).join('\n'));
        }

        const fresh = freshRevealed();
        if (fresh.length) parts.push('本次新刮 ' + fresh.length + ' 个\n\n' + buildRowsText(fresh));
        const older = olderRevealed();
        if (older.length) parts.push('之前已刮 ' + older.length + ' 个\n\n' + buildRowsText(older));

        const skipped = skippedRows();
        if (skipped.length) {
            parts.push('不可兑换 ' + skipped.length + ' 个\n\n'
                + skipped.map((r) => r.name + (r.skipReason ? '  ·  ' + r.skipReason : '')).join('\n'));
        }
        return parts.join('\n\n');
    }

    function copyToClipboard(text, label) {
        if (!text) { log('没有可复制的内容'); return; }
        const tip = label || ('已复制 ' + text.split('\n').length + ' 行到剪贴板');
        try {
            if (typeof GM_setClipboard === 'function') {
                GM_setClipboard(text, 'text/plain');
                log(tip);
                return;
            }
        } catch (e) {}
        const done = () => log(tip);
        try {
            W.navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
        } catch (e) {
            fallbackCopy(text, done);
        }
    }

    function fallbackCopy(text, done) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { log('复制失败，请手动从详情框复制'); }
        ta.remove();
    }

    function copyFresh() {
        const list = freshRevealed();
        if (!list.length) { log('本次没有新刮到 Key'); return 0; }
        copyToClipboard(buildRowsText(list), '已复制本次新刮的 ' + list.length + ' 个 Key');
        return list.length;
    }

    function copyAllRevealed() {
        const list = revealedRows();
        if (!list.length) { log('还没有已刮的 Key'); return 0; }
        copyToClipboard(buildRowsText(list), '已复制全部已刮的 ' + list.length + ' 个 Key');
        return list.length;
    }

    function afterCollect() {
        const n = freshRevealed().length;
        if (!n) { log('本次没有新刮到 Key'); return; }
        if (CONFIG.autoCopyAfterRedeem) copyFresh();
        else log('本次新刮 ' + n + ' 个 Key，点「复制本次」拿走');
    }

    const CSS = `
#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm{--ksd-bg-0:#0a0d12;--ksd-bg-1:#11141b;--ksd-bg-2:#181d27;--ksd-bg-3:#222938;--ksd-bd-1:rgba(255,255,255,.08);--ksd-bd-2:rgba(255,255,255,.16);--ksd-fg-1:#eef2f8;--ksd-fg-2:#9aa7bc;--ksd-fg-3:#7f8ea6;--ksd-accent:#635bff;--ksd-accent-h:#756eff;--ksd-accent-soft:rgba(99,91,255,.18);--ksd-ok:#6ee7a8;--ksd-ok-bg:#0e241b;--ksd-warn:#f5c469;--ksd-warn-bg:#281f0f;--ksd-bad:#f58a8a;--ksd-bad-bg:#2a1417;--ksd-r-sm:5px;--ksd-r-md:8px;--ksd-r-lg:12px;--ksd-font:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",Roboto,sans-serif;--ksd-mono:ui-monospace,"SFMono-Regular","Cascadia Code",Consolas,"Courier New",monospace;font:13px/1.5 var(--ksd-font);color:var(--ksd-fg-1);text-align:left;letter-spacing:0;-webkit-font-smoothing:antialiased;box-sizing:border-box}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) *{box-sizing:border-box}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) [hidden]{display:none!important}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button{font-family:var(--ksd-font);font-size:12.5px;font-weight:500;line-height:18px;letter-spacing:0;text-transform:none;text-decoration:none;min-height:0;min-width:0;height:auto;width:auto;margin:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--ksd-bd-1);border-radius:var(--ksd-r-sm);padding:5px 11px;background:var(--ksd-bg-2);color:var(--ksd-fg-1);box-shadow:inset 0 1px 0 rgba(255,255,255,.05);outline:none;transition:background .14s ease,border-color .14s ease,color .14s ease,transform .1s ease,opacity .14s ease;white-space:nowrap;user-select:none;-webkit-appearance:none;appearance:none}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button:where(:hover:not(:disabled)){background:var(--ksd-bg-3);border-color:var(--ksd-bd-2)}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button:where(:active:not(:disabled)){transform:translateY(.5px)}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button:where(:disabled){opacity:.42;cursor:not-allowed}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button.ksd-primary,:is(#ksd-lib) button.ksd-lib-primary{background:linear-gradient(180deg,#6e67ff 0%,var(--ksd-accent) 100%);border-color:rgba(255,255,255,.16);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 1px 2px rgba(0,0,0,.35)}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button.ksd-primary:hover:not(:disabled),:is(#ksd-lib) button.ksd-lib-primary:hover:not(:disabled){background:linear-gradient(180deg,#7c76ff 0%,var(--ksd-accent-h) 100%);border-color:rgba(255,255,255,.24)}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button.ksd-soft{background:var(--ksd-bg-2);color:var(--ksd-fg-2)}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button.ksd-soft:hover:not(:disabled){color:var(--ksd-fg-1)}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) button.ksd-copied{background:var(--ksd-ok-bg)!important;border-color:rgba(110,231,168,.35)!important;color:var(--ksd-ok)!important}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) :focus-visible{outline:none;box-shadow:0 0 0 2px var(--ksd-bg-1),0 0 0 4px var(--ksd-accent)!important}
:is(#ksd-panel,#ksd-lib,#ksd-settings,#ksd-confirm) svg{width:14px;height:14px;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
:is(#ksd-panel,#ksd-lib,#ksd-settings) ::-webkit-scrollbar{width:7px;height:7px}
:is(#ksd-panel,#ksd-lib,#ksd-settings) ::-webkit-scrollbar-track{background:transparent}
:is(#ksd-panel,#ksd-lib,#ksd-settings) ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.16);border-radius:999px;border:2px solid transparent;background-clip:content-box}
:is(#ksd-panel,#ksd-lib,#ksd-settings) ::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,.28);background-clip:content-box}
:is(#ksd-panel,#ksd-lib,#ksd-settings) *{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.18) transparent}
@keyframes ksd-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.82)}}
@keyframes ksd-indet{0%{transform:translateX(-45%) scaleX(.35)}50%{transform:translateX(35%) scaleX(.55)}100%{transform:translateX(120%) scaleX(.35)}}
#ksd-panel{position:relative;margin:12px 0 18px;padding:12px 14px;border-radius:var(--ksd-r-lg);background:linear-gradient(180deg,#151923 0%,var(--ksd-bg-1) 100%);border:1px solid var(--ksd-bd-1);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 8px 28px rgba(0,0,0,.35);overflow:hidden}
#ksd-panel.ksd-fixed{position:fixed;right:16px;bottom:16px;width:min(560px,calc(100vw - 32px));margin:0;z-index:2147483000;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 18px 48px rgba(0,0,0,.62)}
#ksd-panel .ksd-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
#ksd-panel .ksd-sep{width:1px;height:18px;background:var(--ksd-bd-1);flex:0 0 auto;margin:0 2px}
#ksd-panel .ksd-lbl{font-size:11.5px;color:var(--ksd-fg-3);font-weight:500;flex:0 0 auto}
#ksd-panel .ksd-seg{display:inline-flex;padding:2px;border-radius:7px;background:var(--ksd-bg-0);border:1px solid var(--ksd-bd-1);gap:2px}
#ksd-panel .ksd-seg button{border:0;border-radius:5px;padding:3px 9px;font-size:12px;line-height:18px;background:transparent;color:var(--ksd-fg-2);box-shadow:none;font-variant-numeric:tabular-nums}
#ksd-panel .ksd-seg button:hover:not(:disabled){background:var(--ksd-bg-2);color:var(--ksd-fg-1)}
#ksd-panel .ksd-seg button.ksd-on{background:var(--ksd-accent);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
#ksd-panel .ksd-seg button.ksd-on:hover:not(:disabled){background:var(--ksd-accent-h)}
#ksd-panel #ksd-count{margin-left:auto;padding:2px 9px;border-radius:999px;background:var(--ksd-bg-0);border:1px solid var(--ksd-bd-1);font-size:11.5px;color:var(--ksd-fg-2);white-space:nowrap;font-variant-numeric:tabular-nums}
#ksd-panel #ksd-count:empty{display:none}
#ksd-panel .ksd-meta{display:flex;align-items:center;gap:8px;margin-top:8px;min-height:18px}
#ksd-panel #ksd-status{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--ksd-fg-2);word-break:break-all}
#ksd-panel #ksd-status.ksd-live::before,#ksd-lib .ksd-lib-status.ksd-live::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--ksd-accent);box-shadow:0 0 8px var(--ksd-accent);animation:ksd-pulse 1.2s ease-in-out infinite;flex:0 0 auto}
#ksd-panel #ksd-log{margin-top:3px;font-size:11.5px;color:var(--ksd-fg-3);min-height:16px;word-break:break-all}
#ksd-panel .ksd-notice{font-size:12px;color:var(--ksd-warn);padding:3px 9px;border-radius:6px;background:var(--ksd-warn-bg);border:1px solid rgba(245,196,105,.22)}
.ksd-prog{height:2px;width:100%;background:transparent;overflow:hidden;opacity:0;transition:opacity .16s ease}
.ksd-prog.ksd-on{opacity:1;background:rgba(255,255,255,.06)}
.ksd-prog i{display:block;height:100%;width:100%;background:linear-gradient(90deg,var(--ksd-accent),#9b8cff);transform-origin:left center;transform:scaleX(0);transition:transform .2s cubic-bezier(.16,1,.3,1)}
.ksd-prog.ksd-indet i{animation:ksd-indet 1.3s ease-in-out infinite}
#ksd-panel .ksd-prog{position:absolute;left:0;right:0;bottom:0}
#ksd-panel .ksd-res{margin-top:10px;border-radius:var(--ksd-r-md);border:1px solid var(--ksd-bd-1);background:var(--ksd-bg-0);overflow:hidden}
#ksd-panel .ksd-res-hd{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:7px 10px;background:rgba(255,255,255,.025);border-bottom:1px solid var(--ksd-bd-1)}
#ksd-panel .ksd-res-chips{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin-right:auto}
#ksd-panel .ksd-rchip{padding:1px 7px;border-radius:999px;font-size:11px;font-weight:500;font-variant-numeric:tabular-nums;background:var(--ksd-bg-2);color:var(--ksd-fg-2)}
#ksd-panel .ksd-rchip-ok{background:var(--ksd-ok-bg);color:var(--ksd-ok)}
#ksd-panel .ksd-rchip-warn{background:var(--ksd-warn-bg);color:var(--ksd-warn)}
#ksd-panel .ksd-rchip-dim{background:rgba(255,255,255,.06);color:var(--ksd-fg-3)}
#ksd-panel .ksd-msw{display:inline-flex;padding:2px;border-radius:6px;background:var(--ksd-bg-1);border:1px solid var(--ksd-bd-1);gap:2px}
#ksd-panel .ksd-msw button{border:0;border-radius:4px;padding:2px 8px;font-size:11px;background:transparent;color:var(--ksd-fg-3);box-shadow:none}
#ksd-panel .ksd-msw button:hover{color:var(--ksd-fg-1);background:var(--ksd-bg-2)}
#ksd-panel .ksd-msw button.ksd-on{background:var(--ksd-bg-3);color:var(--ksd-fg-1)}
#ksd-panel .ksd-log-btn{padding:2px 8px;font-size:11px;background:transparent;border-color:var(--ksd-bd-1);color:var(--ksd-fg-3);box-shadow:none}
#ksd-panel .ksd-log-btn.ksd-on{background:var(--ksd-bg-2);color:var(--ksd-fg-1)}
#ksd-panel .ksd-cards{max-height:280px;overflow:auto;padding:4px 8px 8px}
#ksd-panel .ksd-card-grp{padding:8px 4px 4px;font-size:11px;font-weight:600;color:var(--ksd-fg-3);display:flex;align-items:center;gap:6px;letter-spacing:.02em}
#ksd-panel .ksd-card-grp a{color:var(--ksd-fg-3);text-decoration:none;display:inline-flex;align-items:center}
#ksd-panel .ksd-card-grp a:hover{color:var(--ksd-fg-1)}
#ksd-panel .ksd-card-row{display:flex;align-items:center;gap:8px;min-height:34px;padding:4px 8px;border-radius:6px;transition:background .12s ease;content-visibility:auto;contain-intrinsic-size:auto 34px;contain:layout style}
#ksd-panel .ksd-card-row:hover{background:rgba(255,255,255,.04)}
#ksd-panel .ksd-cdot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;background:var(--ksd-fg-3)}
#ksd-panel .ksd-cdot-ok{background:var(--ksd-ok)}
#ksd-panel .ksd-cdot-warn{background:var(--ksd-warn)}
#ksd-panel .ksd-cdot-dim{background:var(--ksd-fg-3);opacity:.6}
#ksd-panel .ksd-cnm{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;color:var(--ksd-fg-1)}
#ksd-panel .ksd-cright{flex:0 0 auto;display:flex;align-items:center;gap:6px;max-width:56%}
#ksd-panel .ksd-ckey{max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:12px/1.35 var(--ksd-mono);color:var(--ksd-ok);background:var(--ksd-bg-1);border:1px solid rgba(110,231,168,.2);border-radius:5px;padding:2px 7px;cursor:pointer;transition:border-color .14s,background .14s}
#ksd-panel .ksd-ckey:hover{border-color:rgba(110,231,168,.45);background:var(--ksd-ok-bg)}
#ksd-panel .ksd-ccopy{padding:2px 8px;font-size:11px}
#ksd-panel .ksd-cst{font-size:11px;color:var(--ksd-fg-3);white-space:nowrap}
#ksd-panel .ksd-cst-warn{color:var(--ksd-warn)}
#ksd-panel .ksd-clogs{margin:0;padding:8px 10px;border-top:1px solid var(--ksd-bd-1);background:#080a0f;color:var(--ksd-fg-3);font:11.5px/1.55 var(--ksd-mono);max-height:130px;overflow:auto;white-space:pre-wrap;word-break:break-all}
#ksd-panel textarea{display:block;width:100%;height:200px;margin:0;padding:10px 12px;border:0;border-radius:0;background:var(--ksd-bg-0);color:var(--ksd-ok);font:12px/1.6 var(--ksd-mono);resize:vertical;white-space:pre;overflow:auto;outline:none}
#ksd-panel .ksd-res[data-mode="cards"] textarea{display:none}
#ksd-panel .ksd-res[data-mode="text"] .ksd-cards,#ksd-panel .ksd-res[data-mode="text"] .ksd-clogs{display:none}
.ksd-keylive{display:block;width:100%;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent}
.ksd-keylive .ksd-copy:hover{filter:brightness(.94)}
#ksd-confirm,#ksd-settings,#ksd-lib{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(4,6,10,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .16s ease,visibility .16s ease}
#ksd-confirm.ksd-open,#ksd-settings.ksd-open,#ksd-lib.ksd-open{opacity:1;visibility:visible;pointer-events:auto}
#ksd-confirm .ksd-cf-card,#ksd-settings .ksd-set-card,#ksd-lib .ksd-lib-card{transform:translateY(8px) scale(.985);transition:transform .18s cubic-bezier(.16,1,.3,1);background:var(--ksd-bg-1);border:1px solid var(--ksd-bd-2);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 28px 80px rgba(0,0,0,.72)}
#ksd-confirm.ksd-open .ksd-cf-card,#ksd-settings.ksd-open .ksd-set-card,#ksd-lib.ksd-open .ksd-lib-card{transform:none}
#ksd-confirm{z-index:2147483700}
#ksd-confirm .ksd-cf-card{width:min(410px,calc(100vw - 32px));padding:18px 20px;border-radius:var(--ksd-r-lg)}
#ksd-confirm .ksd-cf-hd{display:flex;align-items:center;gap:9px;margin-bottom:10px}
#ksd-confirm .ksd-cf-ico{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:var(--ksd-warn-bg);color:var(--ksd-warn);border:1px solid rgba(245,196,105,.24);flex:0 0 auto}
#ksd-confirm .ksd-cf-hd b{font-size:14px;font-weight:600;color:var(--ksd-fg-1)}
#ksd-confirm .ksd-cf-card p{margin:0 0 16px;font-size:13px;line-height:1.65;color:var(--ksd-fg-2);word-break:break-word;white-space:pre-line}
#ksd-confirm .ksd-cf-foot{display:flex;justify-content:flex-end;gap:8px}
#ksd-settings{z-index:2147483500}
#ksd-settings .ksd-set-card{width:min(740px,calc(100vw - 24px));max-height:calc(100vh - 56px);display:flex;flex-direction:column;border-radius:14px;overflow:hidden}
#ksd-settings .ksd-set-head{position:relative;display:flex;align-items:center;gap:8px;padding:14px 48px 14px 18px;border-bottom:1px solid var(--ksd-bd-1);background:linear-gradient(180deg,rgba(255,255,255,.03) 0%,transparent 100%)}
#ksd-settings .ksd-set-head b{font-size:14.5px;font-weight:600;letter-spacing:-.01em}
#ksd-settings .ksd-set-x{position:absolute;top:10px;right:12px;width:28px;height:28px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--ksd-fg-3);box-shadow:none}
#ksd-settings .ksd-set-x:hover{background:var(--ksd-bg-3);color:var(--ksd-fg-1)}
#ksd-settings .ksd-set-body{overflow:auto;padding:12px 18px 16px;display:flex;flex-direction:column;gap:10px}
#ksd-settings .ksd-set-sec{padding:11px 14px;border-radius:10px;background:var(--ksd-bg-2);border:1px solid var(--ksd-bd-1)}
#ksd-settings .ksd-set-sec h4{margin:0 0 8px;font-size:11.5px;color:var(--ksd-fg-3);font-weight:600;letter-spacing:.04em;text-transform:uppercase}
#ksd-settings .ksd-set-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 18px}
#ksd-settings .ksd-set-row{display:flex;align-items:center;gap:10px;min-height:34px;padding:2px 0}
#ksd-settings .ksd-set-row label{flex:1 1 auto;font-size:12.5px;color:var(--ksd-fg-1);cursor:pointer;margin:0}
#ksd-settings .ksd-set-row input[type=number],#ksd-settings .ksd-set-row input[type=text]{width:104px;padding:5px 9px;border-radius:6px;border:1px solid var(--ksd-bd-2);background:var(--ksd-bg-0);color:var(--ksd-fg-1);font:12px/1.4 var(--ksd-mono);font-variant-numeric:tabular-nums;flex:0 0 auto;outline:none;transition:border-color .14s}
#ksd-settings .ksd-set-row input[type=number]{-moz-appearance:textfield}
#ksd-settings .ksd-set-row input[type=number]::-webkit-outer-spin-button,#ksd-settings .ksd-set-row input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
#ksd-settings .ksd-set-row input:focus{border-color:var(--ksd-accent)}
#ksd-settings .ksd-set-row.ksd-sid-row label{flex:0 0 auto}
#ksd-settings .ksd-set-row.ksd-sid-row input[type=text]{flex:1 1 auto;width:auto;min-width:0}
#ksd-settings .ksd-set-hint{margin-left:auto;font-size:11.5px;color:var(--ksd-fg-3);white-space:nowrap;font-variant-numeric:tabular-nums}
#ksd-settings .ksd-set-row.ksd-hb-row{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 18px}
#ksd-settings .ksd-hb-cell{display:flex;align-items:center;gap:10px;min-height:34px;padding:2px 0}
#ksd-settings .ksd-hb-cell label{flex:1 1 auto;font-size:12.5px;color:var(--ksd-fg-1);cursor:pointer;margin:0}
#ksd-settings .ksd-hb-cell.ksd-hb-right{justify-content:flex-end}
#ksd-settings input[type=checkbox].ksd-sw{appearance:none;-webkit-appearance:none;position:relative;flex:0 0 auto;width:36px;height:20px;margin:0;border-radius:999px;background:#2b3344;border:1px solid var(--ksd-bd-1);cursor:pointer;transition:background .16s ease,border-color .16s ease}
#ksd-settings input[type=checkbox].ksd-sw::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#eef2f8;box-shadow:0 1px 3px rgba(0,0,0,.4);transition:transform .18s cubic-bezier(.16,1,.3,1)}
#ksd-settings input[type=checkbox].ksd-sw:checked{background:var(--ksd-accent);border-color:rgba(255,255,255,.2)}
#ksd-settings input[type=checkbox].ksd-sw:checked::after{transform:translateX(16px)}
#ksd-settings .ksd-set-foot{display:flex;align-items:center;gap:8px;padding:12px 18px;border-top:1px solid var(--ksd-bd-1);background:rgba(0,0,0,.16)}
#ksd-settings .ksd-set-tip{margin-left:auto;font-size:11.5px;color:var(--ksd-fg-3)}
#ksd-settings .ksd-dirty-dot{width:6px;height:6px;border-radius:50%;background:var(--ksd-warn);display:inline-block}
@media (max-width:620px){#ksd-settings .ksd-set-rows,#ksd-settings .ksd-set-row.ksd-hb-row{grid-template-columns:1fr}}
#ksd-lib{z-index:2147483400}
#ksd-lib .ksd-lib-card{position:relative;display:flex;flex-direction:column;width:min(1140px,calc(100vw - 36px));height:min(800px,calc(100vh - 44px));border-radius:14px;overflow:hidden}
#ksd-lib .ksd-lib-top{display:flex;align-items:center;gap:7px;padding:12px 16px;border-bottom:1px solid var(--ksd-bd-1);background:linear-gradient(180deg,rgba(255,255,255,.03) 0%,transparent 100%)}
#ksd-lib .ksd-lib-brand{display:inline-flex;align-items:center;gap:7px;margin-right:4px;color:var(--ksd-accent)}
#ksd-lib .ksd-lib-h{font-size:14.5px;font-weight:600;color:var(--ksd-fg-1);letter-spacing:-.01em}
#ksd-lib .ksd-lib-chip{padding:3px 9px;border-radius:999px;background:var(--ksd-bg-2);border:1px solid var(--ksd-bd-1);color:var(--ksd-fg-2);font-size:11.5px;font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums;box-shadow:none}
#ksd-lib button.ksd-lib-chip:hover{border-color:var(--ksd-bd-2);color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-chip.ksd-chip-on{border-color:var(--ksd-accent);box-shadow:0 0 0 1px rgba(99,91,255,.35)}
#ksd-lib .ksd-lib-chip.ksd-lib-ok{background:var(--ksd-ok-bg);border-color:rgba(110,231,168,.2);color:var(--ksd-ok)}
#ksd-lib .ksd-lib-chip.ksd-lib-warn{background:var(--ksd-warn-bg);border-color:rgba(245,196,105,.22);color:var(--ksd-warn)}
#ksd-lib .ksd-lib-chip.ksd-lib-bad{background:var(--ksd-bad-bg);border-color:rgba(245,138,138,.22);color:var(--ksd-bad)}
#ksd-lib .ksd-lib-gap{margin-left:auto}
#ksd-lib .ksd-lib-search{position:relative;display:inline-flex;align-items:center;width:230px;background:var(--ksd-bg-0);border:1px solid var(--ksd-bd-1);border-radius:7px;padding:0 8px;gap:6px;transition:border-color .14s,box-shadow .14s}
#ksd-lib .ksd-lib-search:focus-within{border-color:var(--ksd-accent);box-shadow:0 0 0 3px var(--ksd-accent-soft)}
#ksd-lib .ksd-lib-search>svg{width:13px;height:13px;color:var(--ksd-fg-3)}
#ksd-lib #ksd-lib-q{flex:1 1 auto;min-width:0;width:100%;padding:6px 0;border:0;background:transparent;color:var(--ksd-fg-1);font:12px/1.35 var(--ksd-font);outline:none;box-shadow:none!important}
#ksd-lib #ksd-lib-q::placeholder{color:var(--ksd-fg-3)}
#ksd-lib #ksd-lib-q::-webkit-search-cancel-button{display:none}
#ksd-lib .ksd-lib-qclr{width:18px;height:18px;padding:0;border:0;border-radius:4px;background:transparent;color:var(--ksd-fg-3);box-shadow:none}
#ksd-lib .ksd-lib-qclr:hover{background:var(--ksd-bg-3);color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-qclr svg{width:11px;height:11px}
#ksd-lib .ksd-kbd{font:10.5px/1 var(--ksd-mono);color:var(--ksd-fg-3);padding:2px 5px;border-radius:4px;border:1px solid var(--ksd-bd-1);background:var(--ksd-bg-2);flex:0 0 auto}
#ksd-lib .ksd-lib-search:focus-within .ksd-kbd{display:none}
#ksd-lib .ksd-lib-ico{width:30px;height:30px;padding:0;border-color:transparent;background:transparent;color:var(--ksd-fg-2);box-shadow:none}
#ksd-lib .ksd-lib-ico:hover{background:var(--ksd-bg-2);border-color:var(--ksd-bd-1);color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-split{flex:1;display:flex;min-height:0}
#ksd-lib .ksd-lib-side{flex:0 0 268px;display:flex;flex-direction:column;min-height:0;background:#0d1016;border-right:1px solid var(--ksd-bd-1)}
#ksd-lib .ksd-lib-sideh{display:flex;align-items:center;gap:6px;padding:10px 10px 8px 14px;font-size:11.5px;color:var(--ksd-fg-2);border-bottom:1px solid var(--ksd-bd-1)}
#ksd-lib .ksd-lib-sideh em{font-style:normal;color:var(--ksd-fg-3);font-variant-numeric:tabular-nums;margin-left:2px}
#ksd-lib .ksd-lib-fseg{display:inline-flex;margin-left:auto;padding:2px;border-radius:6px;background:var(--ksd-bg-0);border:1px solid var(--ksd-bd-1);gap:1px}
#ksd-lib .ksd-lib-fseg button{padding:2px 7px;border:0;border-radius:4px;background:transparent;color:var(--ksd-fg-3);font-size:11px;line-height:1.4;box-shadow:none}
#ksd-lib .ksd-lib-fseg button:hover{color:var(--ksd-fg-1);background:var(--ksd-bg-2)}
#ksd-lib .ksd-lib-fseg button.ksd-on{background:var(--ksd-accent-soft);color:#dcd9ff}
#ksd-lib .ksd-lib-packs{flex:1;overflow:auto;padding:6px}
#ksd-lib .ksd-lib-pack{position:relative;display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px 10px;margin-bottom:2px;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--ksd-fg-2);text-align:left;font-size:12px;font-weight:400;box-shadow:none;justify-content:flex-start;overflow:hidden;content-visibility:auto;contain-intrinsic-size:auto 36px;contain:layout style}
#ksd-lib .ksd-lib-pack:hover{background:rgba(255,255,255,.04);border-color:transparent;color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-pack.ksd-on{background:var(--ksd-accent-soft);border-color:rgba(99,91,255,.45);color:var(--ksd-fg-1);font-weight:500}
#ksd-lib .ksd-lib-pdot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;background:var(--ksd-fg-3)}
#ksd-lib .ksd-lib-pn{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ksd-lib .ksd-lib-pack em{flex:0 0 auto;font-style:normal;font-size:11px;color:var(--ksd-fg-3);font-variant-numeric:tabular-nums}
#ksd-lib .ksd-lib-pack.ksd-on em{color:var(--ksd-fg-2)}
#ksd-lib .ksd-lib-pbar{position:absolute;left:10px;right:10px;bottom:3px;height:2px;border-radius:999px;background:rgba(255,255,255,.06);overflow:hidden;pointer-events:none}
#ksd-lib .ksd-lib-pbar i{display:block;height:100%;background:linear-gradient(90deg,var(--ksd-ok),#38bdf8);opacity:.72;transition:width .2s ease}
#ksd-lib .ksd-lib-sidef{padding:8px 14px 10px;font-size:11px;color:var(--ksd-fg-3);border-top:1px solid var(--ksd-bd-1)}
#ksd-lib .ksd-lib-main{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;background:var(--ksd-bg-1)}
#ksd-lib .ksd-lib-head{display:flex;flex-direction:column;gap:3px;padding:14px 20px 6px;min-width:0}
#ksd-lib .ksd-lib-head b{font-size:15px;font-weight:600;color:var(--ksd-fg-1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:-.01em}
#ksd-lib .ksd-lib-head span{font-size:11.5px;color:var(--ksd-fg-3);font-variant-numeric:tabular-nums}
#ksd-lib .ksd-lib-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 20px 11px;border-bottom:1px solid var(--ksd-bd-1)}
#ksd-lib .ksd-lib-acts .ksd-lib-lbl{font-size:11.5px;color:var(--ksd-fg-3)}
#ksd-lib .ksd-lib-seg{display:inline-flex;padding:2px;border-radius:6px;background:var(--ksd-bg-0);border:1px solid var(--ksd-bd-1);gap:2px}
#ksd-lib .ksd-lib-seg button{border:0;border-radius:4px;padding:4px 9px;font-size:12px;background:transparent;color:var(--ksd-fg-2);box-shadow:none}
#ksd-lib .ksd-lib-seg button:hover:not(:disabled){background:var(--ksd-bg-2);color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-ghost{background:transparent;border-color:transparent;color:var(--ksd-fg-2);box-shadow:none}
#ksd-lib .ksd-lib-ghost:hover{background:var(--ksd-bg-2);border-color:var(--ksd-bd-1);color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-sep{width:1px;height:18px;background:var(--ksd-bd-1);margin:0 2px}
#ksd-lib .ksd-lib-status{display:flex;align-items:center;gap:6px;min-height:22px;padding:4px 20px 2px;font-size:11.5px;color:var(--ksd-fg-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ksd-lib .ksd-lib-list{flex:1;overflow:auto;padding:2px 16px 18px}
#ksd-lib .ksd-lib-plat{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:10px 6px 6px;background:rgba(17,20,27,.9);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border-bottom:1px solid var(--ksd-bd-1)}
#ksd-lib .ksd-lib-plat em{font-style:normal;font-size:11px;color:var(--ksd-fg-3);font-variant-numeric:tabular-nums}
#ksd-lib .ksd-plat-pill{display:inline-flex;align-items:center;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.02em;background:var(--ksd-bg-2);color:var(--ksd-fg-2);border:1px solid var(--ksd-bd-1)}
#ksd-lib .ksd-plat-steam{background:rgba(56,189,248,.12);border-color:rgba(56,189,248,.26);color:#7dd3fc}
#ksd-lib .ksd-plat-epic{background:rgba(226,232,240,.1);border-color:rgba(226,232,240,.22);color:#e2e8f0}
#ksd-lib .ksd-plat-gog{background:rgba(192,132,252,.13);border-color:rgba(192,132,252,.28);color:#d8b4fe}
#ksd-lib .ksd-plat-drm{background:var(--ksd-ok-bg);border-color:rgba(110,231,168,.24);color:var(--ksd-ok)}
#ksd-lib .ksd-lib-row{display:flex;align-items:center;gap:10px;min-height:38px;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,.045);border-radius:6px;transition:background .12s ease;content-visibility:auto;contain-intrinsic-size:auto 38px;contain:layout style}
#ksd-lib .ksd-lib-row:hover{background:rgba(255,255,255,.035)}
#ksd-lib .ksd-lib-dot{flex:0 0 auto;width:7px;height:7px;border-radius:50%;background:var(--ksd-fg-3)}
#ksd-lib .ksd-lib-nw{display:flex;align-items:center;gap:5px;flex:1;min-width:0}
#ksd-lib .ksd-lib-nm{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ksd-fg-1);font-size:12.5px}
#ksd-lib .ksd-lib-jump{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:5px;color:var(--ksd-fg-3);text-decoration:none;opacity:.8;transition:opacity .12s,background .12s,color .12s}
#ksd-lib .ksd-lib-jump:hover{opacity:1;color:var(--ksd-fg-1);background:var(--ksd-bg-3)}
#ksd-lib .ksd-lib-jump svg{width:12px;height:12px}
#ksd-lib .ksd-lib-right{flex:0 0 auto;display:flex;align-items:center;gap:6px;max-width:54%}
#ksd-lib .ksd-lib-key{display:block;max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:12px/1.4 var(--ksd-mono);color:var(--ksd-ok);background:var(--ksd-bg-0);border:1px solid rgba(110,231,168,.2);border-radius:5px;padding:3px 8px;cursor:pointer;transition:border-color .14s,background .14s}
#ksd-lib .ksd-lib-key:hover{border-color:rgba(110,231,168,.48);background:var(--ksd-ok-bg)}
#ksd-lib .ksd-lib-copy{padding:3px 9px;font-size:11.5px;min-width:48px}
#ksd-lib .ksd-lib-st{font-size:11.5px;white-space:nowrap;padding:1px 7px;border-radius:999px;background:rgba(255,255,255,.04)}
#ksd-lib .ksd-lib-note{margin-right:4px;font-size:11.5px;font-weight:500;white-space:nowrap}
#ksd-lib .ksd-lib-grp{display:inline-flex;align-items:center;gap:6px}
#ksd-lib .ksd-lib-grp[hidden]{display:none}
#ksd-lib .ksd-lib-t-ok{color:var(--ksd-ok)}
#ksd-lib .ksd-lib-t-warn{color:var(--ksd-warn)}
#ksd-lib .ksd-lib-t-bad{color:var(--ksd-bad)}
#ksd-lib .ksd-lib-t-dim{color:var(--ksd-fg-3)}
#ksd-lib .ksd-lib-dot.ksd-lib-t-ok,#ksd-lib .ksd-lib-pdot.ksd-lib-t-ok{background:var(--ksd-ok)}
#ksd-lib .ksd-lib-dot.ksd-lib-t-warn,#ksd-lib .ksd-lib-pdot.ksd-lib-t-warn{background:var(--ksd-warn)}
#ksd-lib .ksd-lib-dot.ksd-lib-t-bad,#ksd-lib .ksd-lib-pdot.ksd-lib-t-bad{background:var(--ksd-bad)}
#ksd-lib .ksd-lib-empty{padding:32px 12px;color:var(--ksd-fg-3);font-size:12.5px;text-align:center}
#ksd-lib .ksd-lib-menu{position:absolute;right:14px;top:52px;z-index:5;min-width:154px;display:flex;flex-direction:column;gap:2px;padding:6px;border-radius:10px;background:var(--ksd-bg-2);border:1px solid var(--ksd-bd-2);box-shadow:0 16px 40px rgba(0,0,0,.62)}
#ksd-lib .ksd-lib-menu[hidden]{display:none}
#ksd-lib .ksd-lib-menu button{justify-content:flex-start;text-align:left;background:transparent;border-color:transparent;box-shadow:none;padding:7px 10px;font-size:12px;color:var(--ksd-fg-1)}
#ksd-lib .ksd-lib-menu button:hover{background:var(--ksd-bg-3)}
#ksd-lib .ksd-lib-menu .ksd-menu-sep{height:1px;background:var(--ksd-bd-1);margin:4px 4px}
#ksd-lib .ksd-lib-menu .ksd-menu-warn{color:var(--ksd-warn)}
@media (max-width:760px){#ksd-lib .ksd-lib-split{flex-direction:column}#ksd-lib .ksd-lib-side{flex:0 0 210px;border-right:0;border-bottom:1px solid var(--ksd-bd-1)}#ksd-lib .ksd-lib-search{width:150px}}
@media (prefers-reduced-motion:reduce){#ksd-confirm,#ksd-settings,#ksd-lib,#ksd-confirm .ksd-cf-card,#ksd-settings .ksd-set-card,#ksd-lib .ksd-lib-card,#ksd-panel .ksd-prog i,#ksd-lib .ksd-prog i{transition:none!important;animation:none!important}}
`;
    const CSS_ID = 'ksd-style';

    function applyCss() {
        if (document.getElementById(CSS_ID)) return;
        const el = document.createElement('style');
        el.id = CSS_ID;
        el.textContent = CSS;
        (document.head || document.documentElement).appendChild(el);
    }

    function isFlexContainer(el) {
        if (!el || el.nodeType !== 1) return false;
        try {
            const w = el.ownerDocument && el.ownerDocument.defaultView;
            if (!w || !w.getComputedStyle) return false;
            const d = w.getComputedStyle(el).display;
            return d === 'flex' || d === 'inline-flex';
        } catch (e) { return false; }
    }

    function isVisible(el) {
        if (!el || el.nodeType !== 1) return false;
        for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
            let s = null;
            try {
                const w = e.ownerDocument && e.ownerDocument.defaultView;
                if (w && w.getComputedStyle) s = w.getComputedStyle(e);
            } catch (err) {}
            if (s && (s.display === 'none' || s.visibility === 'hidden')) return false;
        }
        return true;
    }

    function pickVisible(sel) {
        return Array.from(document.querySelectorAll(sel)).find(isVisible) || null;
    }

    function anchorAfter(el) {
        let ref = el;
        for (let i = 0; i < 2 && ref.parentElement && ref.parentElement !== document.body && isFlexContainer(ref.parentElement); i++) {
            ref = ref.parentElement;
        }
        return ref;
    }

    function findAnchor() {
        if (SITE.id === 'dig') {
            const t = digTable();
            return (t && t.parentElement) ? { el: t, mode: 'before' } : null;
        }
        if (SITE.id === 'humble') {
            if (hbNewSite()) {
                const slot = hbNewColumn();
                if (slot) return { el: slot, mode: 'prepend', noFloat: true };
            }
            const slots = [
                ['[class*="manager-holder"] > .header', 'after', false],
                ['.js-holder > .header', 'after', false],
                ['.whitebox-redux > .key-container', 'prepend', false],
                ['.key-container.wrapper', 'before', false],
                ['.papers-content > .whitebox-redux', 'before', false],
                ['.whitebox-redux', 'before', false],
                ['[class*="page-header-text"]', 'after', false],
                ['[class*="manager-holder"]', 'prepend', true],
                ['.js-holder', 'prepend', true],
                ['.inner-main-wrapper', 'prepend', true],
                ['.base-main-wrapper', 'prepend', true],
                ['.page-wrap', 'prepend', true],
                ['main', 'prepend', true]
            ];
            for (const slot of slots) {
                const el = pickVisible(slot[0]);
                if (el) return { el: el, mode: slot[1], noFloat: true, fallback: slot[2] };
            }
            return null;
        }
        const after = ['.order-search', '.title-container', '.order-header'];
        const prepend = ['.account-content.orders-and-keys', '.account-content', 'main'];
        for (const s of after) {
            const el = pickVisible(s);
            if (el) return { el: el, mode: 'after' };
        }
        for (const s of prepend) {
            const el = pickVisible(s);
            if (el) return { el: el, mode: 'prepend', fallback: true };
        }
        return null;
    }

    function setProgressBar(id, active, ratio) {
        const el = document.getElementById(id);
        if (!el) return;
        const bar = el.firstElementChild;
        if (!active) {
            el.classList.remove('ksd-on', 'ksd-indet');
            if (bar) bar.style.transform = 'scaleX(0)';
            return;
        }
        el.classList.add('ksd-on');
        if (typeof ratio === 'number' && isFinite(ratio) && ratio > 0) {
            el.classList.remove('ksd-indet');
            if (bar) bar.style.transform = 'scaleX(' + Math.max(0.03, Math.min(1, ratio)).toFixed(3) + ')';
        } else {
            el.classList.add('ksd-indet');
            if (bar) bar.style.transform = '';
        }
    }

    function parseProgress(text) {
        const m = /(\d+)\s*\/\s*(\d+)/.exec(String(text || ''));
        if (!m) return 0;
        const cur = parseInt(m[1], 10);
        const tot = parseInt(m[2], 10);
        return (tot > 0 && cur >= 0 && cur <= tot) ? (cur / tot) : 0;
    }

    function buildHbPanel(route) {
        const on = siteEnabled();
        const need = !!hbPur.needFull;
        const pack = hbPackRoute(route);
        const root = document.createElement('div');
        root.id = 'ksd-panel';
        root.innerHTML = '<div class="ksd-row">'
            + (on
                ? (pack
                    ? '<button data-act="scan">扫描</button>'
                        + '<button class="ksd-primary" data-act="packReveal">一键刮Key</button>'
                        + (CONFIG.enableSteamActivate
                            ? '<button data-act="packActivate">Steam 激活</button>' : '')
                        + '<button data-act="packCopy">复制</button>'
                        + '<button data-act="library">游戏库</button>'
                    : '<button' + (need ? ' class="ksd-primary"' : '') + ' data-act="scan">扫描</button>'
                        + '<button' + (need ? '' : ' class="ksd-primary"') + ' data-act="library">游戏库</button>')
                : '<span class="ksd-notice">已在设置里关闭该站点的刮 Key 功能</span>')
            + '<button data-act="settings">设置</button>'
            + '<span id="ksd-count"></span>'
            + '</div>'
            + '<div class="ksd-meta"><div id="ksd-status"></div></div>'
            + '<div id="ksd-log" hidden></div>'
            + '<textarea readonly hidden></textarea>'
            + '<div class="ksd-prog" id="ksd-prog"><i></i></div>';

        root.addEventListener('click', (ev) => {
            const btn = ev.target.closest('button[data-act]');
            if (!btn) return;
            ev.preventDefault();
            ev.stopPropagation();
            const act = btn.getAttribute('data-act');
            if (act === 'scan') doScan();
            else if (act === 'packReveal') hbPackReveal();
            else if (act === 'packActivate') hbPackActivate();
            else if (act === 'packCopy') hbPackCopy();
            else if (act === 'library') openLib();
            else if (act === 'settings') openSettings();
        });
        return root;
    }

    function buildPanel(route) {
        if (SITE.id === 'humble' && hbNewSite()) return buildHbPanel(route);
        const groups = [];
        if (siteEnabled()) {
            const acts = ['<button class="ksd-primary" data-act="redeem">一键刮Key</button>'];
            if (CONFIG.enableSteamActivate) {
                acts.push('<span class="ksd-lbl">Steam 激活</span><span class="ksd-seg">'
                    + '<button class="ksd-soft" data-act="activate">本次</button>'
                    + '<button class="ksd-soft" data-act="activateAll">全部</button>'
                    + '</span>');
            }
            groups.push(acts.join(''));

            groups.push('<span class="ksd-lbl">复制</span><span class="ksd-seg">'
                + '<button class="ksd-soft" data-act="copy">本次</button>'
                + '<button class="ksd-soft" data-act="copyAll">全部</button>'
                + '</span>');

            const scan = [];
            if (SITE.showScope(route)) {
                scan.push('<span class="ksd-lbl">范围</span><span class="ksd-seg">'
                    + '<button data-act="scope" data-scope="page">本页</button>'
                    + '<button data-act="scope" data-scope="all">全部</button>'
                    + '</span>');
            }
            scan.push('<button data-act="scan">扫描</button>');
            groups.push(scan.join(''));

            groups.push('<button data-act="settings">设置</button>');
        } else {
            groups.push('<span class="ksd-notice">已在设置里关闭该站点的刮 Key 功能</span>');
            groups.push('<button data-act="settings">设置</button>');
        }
        const head = groups.join('<span class="ksd-sep"></span>') + '<span id="ksd-count"></span>';

        const root = document.createElement('div');
        root.id = 'ksd-panel';
        root.innerHTML = '<div class="ksd-row">' + head + '</div>'
            + '<div class="ksd-meta"><div id="ksd-status"></div></div>'
            + '<div id="ksd-log" hidden></div>'
            + '<div class="ksd-res" id="ksd-res" data-mode="' + panelMode + '" hidden>'
            + '<div class="ksd-res-hd">'
            + '<div class="ksd-res-chips" id="ksd-res-chips"></div>'
            + '<button type="button" class="ksd-log-btn" id="ksd-log-btn" data-res-log="1" hidden>日志</button>'
            + '<span class="ksd-msw">'
            + '<button type="button" data-res-mode="cards"' + (panelMode === 'cards' ? ' class="ksd-on"' : '') + '>清单</button>'
            + '<button type="button" data-res-mode="text"' + (panelMode === 'text' ? ' class="ksd-on"' : '') + '>纯文本</button>'
            + '</span>'
            + '</div>'
            + '<div class="ksd-cards" id="ksd-cards"></div>'
            + '<pre class="ksd-clogs" id="ksd-clogs" hidden></pre>'
            + '<textarea readonly hidden></textarea>'
            + '</div>'
            + '<div class="ksd-prog" id="ksd-prog"><i></i></div>';

        root.addEventListener('click', (ev) => {
            const copyEl = ev.target.closest ? ev.target.closest('[data-card-copy]') : null;
            if (copyEl) {
                ev.preventDefault();
                ev.stopPropagation();
                const key = copyEl.getAttribute('data-card-copy') || '';
                if (key) {
                    copyToClipboard(key, '已复制 Key');
                    const copyBtn = copyEl.tagName === 'BUTTON' ? copyEl
                        : (copyEl.parentElement && copyEl.parentElement.querySelector('.ksd-ccopy'));
                    flashCopyBtn(copyBtn, '复制');
                }
                return;
            }
            const modeBtn = ev.target.closest ? ev.target.closest('button[data-res-mode]') : null;
            if (modeBtn) {
                ev.preventDefault();
                ev.stopPropagation();
                panelMode = modeBtn.getAttribute('data-res-mode') === 'text' ? 'text' : 'cards';
                syncPanelMode(root);
                return;
            }
            const logBtn = ev.target.closest ? ev.target.closest('button[data-res-log]') : null;
            if (logBtn) {
                ev.preventDefault();
                ev.stopPropagation();
                panelLogsOpen = !panelLogsOpen;
                syncPanelLogs(root);
                return;
            }
            const btn = ev.target.closest('button[data-act]');
            if (!btn) return;
            ev.preventDefault();
            ev.stopPropagation();
            const act = btn.getAttribute('data-act');
            if (act === 'redeem') doRedeem();
            else if (act === 'activate') doActivateSteam('fresh');
            else if (act === 'activateAll') doActivateSteam('all');
            else if (act === 'copy') copyFresh();
            else if (act === 'copyAll') copyAllRevealed();
            else if (act === 'scope') setScope(btn.getAttribute('data-scope'));
            else if (act === 'scan') doScan();
            else if (act === 'settings') openSettings();
        });
        return root;
    }

    function syncPanelMode(panel) {
        const res = (panel || document).querySelector('#ksd-res');
        if (!res) return;
        res.setAttribute('data-mode', panelMode);
        for (const b of Array.from(res.querySelectorAll('button[data-res-mode]'))) {
            b.classList.toggle('ksd-on', b.getAttribute('data-res-mode') === panelMode);
        }
    }

    function syncPanelLogs(panel) {
        const root = panel || document.getElementById('ksd-panel');
        if (!root) return;
        const btn = root.querySelector('#ksd-log-btn');
        const box = root.querySelector('#ksd-clogs');
        const has = state.logs.length > 0;
        if (btn) {
            btn.hidden = !has;
            btn.textContent = has ? ('日志 ' + state.logs.length) : '日志';
            btn.classList.toggle('ksd-on', panelLogsOpen && has);
        }
        if (box) {
            box.hidden = !(panelLogsOpen && has);
            if (panelLogsOpen && has) box.textContent = state.logs.slice(-60).join('\n');
        }
    }

    let confirmResolve = null;
    let confirmPrevFocus = null;

    function confirmEl() {
        let el = document.getElementById('ksd-confirm');
        if (el) return el;
        el = document.createElement('div');
        el.id = 'ksd-confirm';
        el.setAttribute('role', 'alertdialog');
        el.setAttribute('aria-modal', 'true');
        el.setAttribute('aria-label', '确认操作');
        el.tabIndex = -1;
        el.innerHTML = '<div class="ksd-cf-card">'
            + '<div class="ksd-cf-hd"><span class="ksd-cf-ico">' + KSD_ICO.warn + '</span><b>确认操作</b></div>'
            + '<p id="ksd-cf-text"></p>'
            + '<div class="ksd-cf-foot"><button data-cf="cancel">取消</button>'
            + '<button class="ksd-primary" data-cf="ok">确认激活</button></div></div>';
        el.addEventListener('click', (ev) => {
            if (ev.target === el) { closeConfirm(false); return; }
            const btn = ev.target.closest ? ev.target.closest('button[data-cf]') : null;
            if (btn) closeConfirm(btn.getAttribute('data-cf') === 'ok');
        });
        el.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape') { ev.preventDefault(); closeConfirm(false); }
            else if (ev.key === 'Enter' && ev.target && ev.target.getAttribute && ev.target.getAttribute('data-cf') !== 'cancel') {
                ev.preventDefault();
                closeConfirm(true);
            }
        });
        document.body.appendChild(el);
        return el;
    }

    function askConfirm(text, okText) {
        if (confirmResolve) closeConfirm(false);
        confirmPrevFocus = document.activeElement;
        const el = confirmEl();
        el.querySelector('#ksd-cf-text').textContent = text;
        const okBtn = el.querySelector('button[data-cf="ok"]');
        okBtn.textContent = okText || '确认激活';
        el.classList.add('ksd-open');
        try { okBtn.focus({ preventScroll: true }); } catch (e) {}
        return new Promise((resolve) => { confirmResolve = resolve; });
    }

    function closeConfirm(ok) {
        const el = document.getElementById('ksd-confirm');
        if (el) el.classList.remove('ksd-open');
        const r = confirmResolve;
        confirmResolve = null;
        if (confirmPrevFocus && confirmPrevFocus.focus) {
            try { confirmPrevFocus.focus({ preventScroll: true }); } catch (e) {}
        }
        confirmPrevFocus = null;
        if (r) r(!!ok);
    }

    const SET_SECTIONS = [
        {
            title: '功能开关',
            items: [
                ['enableSteamActivate', 'Steam 批量激活', 'check'],
                ['enableFanatical', 'Fanatical 刮 Key', 'check'],
                ['enableHumble', 'Humble 刮 Key', 'check'],
                ['enableDig', 'DIG 刮 Key', 'check'],
            ],
        },
        {
            title: 'Fanatical',
            items: [
                ['redeemDelay', '刮取间隔 (ms)', 'num'],
                ['domRevealWait', '刮开后等待 (ms)', 'num'],
            ],
        },
        {
            title: 'Humble',
            items: [],
            extra: () => '<div class="ksd-set-row ksd-hb-row">'
                + '<div class="ksd-hb-cell">'
                + '<label for="ksd-cfg-humbleRedeemDelay">刮取间隔 (ms)</label>'
                + settingInputHtml('humbleRedeemDelay', 'num', CONFIG.humbleRedeemDelay)
                + '</div>'
                + '<div class="ksd-hb-cell ksd-hb-right">'
                + '<span class="ksd-set-hint" id="ksd-hb-cache">—</span>'
                + '<button data-set="hbcache">清空缓存</button>'
                + '</div>'
                + '</div>',
        },
        {
            title: 'DailyIndieGame',
            items: [
                ['digRevealDelay', '刮取间隔 (ms)', 'num'],
            ],
        },
        {
            title: '通用',
            items: [
                ['autoCopyAfterRedeem', '刮完自动复制本次 Key', 'check'],
                ['fetchDelay', '拉取订单间隔 (ms)', 'num'],
            ],
        },
        {
            title: 'Steam',
            items: [],
            extra: () => '<div class="ksd-set-row ksd-sid-row">'
                + '<label for="ksd-sid">sessionID</label>'
                + '<input type="text" id="ksd-sid" data-cfg="steamSessionId" placeholder="留空则自动读取">'
                + '<button data-set="sid">读取</button>'
                + '</div>'
                + settingRowHtml('steamActivateDelay', '激活间隔 (ms)', 'num', CONFIG.steamActivateDelay),
        },
    ];

    let settingsDraft = null;

    function settingInputHtml(key, type, val) {
        const id = 'ksd-cfg-' + key;
        return type === 'check'
            ? '<input class="ksd-sw" type="checkbox" id="' + id + '" data-cfg="' + key + '"' + (val ? ' checked' : '') + '>'
            : '<input type="number" id="' + id + '" min="0" step="10" data-cfg="' + key + '" value="' + escapeHtml(val) + '">';
    }

    function settingRowHtml(key, label, type, val) {
        return '<div class="ksd-set-row"><label for="ksd-cfg-' + key + '">' + escapeHtml(label) + '</label>'
            + settingInputHtml(key, type, val) + '</div>';
    }

    function settingSectionHtml(sec) {
        const extra = typeof sec.extra === 'function' ? sec.extra() : (sec.extra || '');
        return '<div class="ksd-set-sec"><h4>' + escapeHtml(sec.title) + '</h4>'
            + '<div class="ksd-set-rows">'
            + sec.items.map((it) => settingRowHtml(it[0], it[1], it[2], CONFIG[it[0]])).join('')
            + extra
            + '</div></div>';
    }

    function syncSettingsDirty() {
        const dot = document.getElementById('ksd-set-dirty');
        if (!dot || !settingsDraft) return;
        const dirty = PERSIST_KEYS.some((k) => settingsDraft[k] !== CONFIG[k]);
        dot.hidden = !dirty;
    }

    function settingsEl() {
        let el = document.getElementById('ksd-settings');
        if (el) return el;
        el = document.createElement('div');
        el.id = 'ksd-settings';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.setAttribute('aria-label', 'KeyScanDumper 设置');
        el.tabIndex = -1;
        el.innerHTML = '<div class="ksd-set-card">'
            + '<div class="ksd-set-head">' + KSD_ICO.gear + '<b>KeyScanDumper 设置</b>'
            + '<button class="ksd-set-x" data-set="close" title="关闭" aria-label="关闭">'
            + '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">'
            + '<path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
            + '</svg></button></div>'
            + '<div class="ksd-set-body">'
            + SET_SECTIONS.map(settingSectionHtml).join('')
            + '</div>'
            + '<div class="ksd-set-foot"><button class="ksd-primary" data-set="save">保存<span class="ksd-dirty-dot" id="ksd-set-dirty" hidden></span></button>'
            + '<button data-set="reset">恢复默认</button>'
            + '<span class="ksd-set-tip" id="ksd-set-tip"></span></div>'
            + '</div>';

        el.addEventListener('click', (ev) => {
            if (ev.target === el) { closeSettings(); return; }
            const btn = ev.target.closest ? ev.target.closest('button[data-set]') : null;
            if (!btn) return;
            const set = btn.getAttribute('data-set');
            if (set === 'close') closeSettings();
            else if (set === 'save') applySettings();
            else if (set === 'reset') { resetConfig(); openSettings(); refreshUI(); }
            else if (set === 'sid') readSteamSid(btn);
            else if (set === 'hbcache') clearHbCache(btn);
        });
        el.addEventListener('change', (ev) => {
            const cb = ev.target;
            if (!settingsDraft || !cb || cb.type !== 'checkbox') return;
            const key = cb.getAttribute && cb.getAttribute('data-cfg');
            if (key) { settingsDraft[key] = cb.checked; syncSettingsDirty(); }
        });
        el.addEventListener('input', (ev) => {
            const inp = ev.target;
            if (!settingsDraft || !inp || !inp.getAttribute) return;
            const key = inp.getAttribute('data-cfg');
            if (!key) return;
            if (inp.type === 'number') {
                const n = parseInt(inp.value, 10);
                settingsDraft[key] = isNaN(n) ? CONFIG_DEFAULTS[key] : n;
            } else settingsDraft[key] = inp.value;
            syncSettingsDirty();
        });
        el.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape') { ev.preventDefault(); closeSettings(); }
            else if ((ev.ctrlKey || ev.metaKey) && String(ev.key).toLowerCase() === 's') {
                ev.preventDefault();
                applySettings();
            }
        });
        document.body.appendChild(el);
        return el;
    }

    function openSettings() {
        const el = settingsEl();
        settingsDraft = {};
        for (const k of PERSIST_KEYS) settingsDraft[k] = CONFIG[k];
        for (const inp of Array.from(el.querySelectorAll('[data-cfg]'))) {
            const key = inp.getAttribute('data-cfg');
            if (inp.type === 'checkbox') inp.checked = !!settingsDraft[key];
            else inp.value = (settingsDraft[key] === undefined || settingsDraft[key] === null) ? '' : settingsDraft[key];
        }
        syncHbCacheText();
        syncSettingsDirty();
        setSettingsTip('');
        el.classList.add('ksd-open');
        try { el.focus({ preventScroll: true }); } catch (e) {}
    }

    function syncHbCacheText() {
        const c = document.getElementById('ksd-hb-cache');
        if (c) c.textContent = hbPurCacheText();
    }

    function closeSettings() {
        const el = document.getElementById('ksd-settings');
        if (el) el.classList.remove('ksd-open');
        settingsDraft = null;
    }

    function setSettingsTip(text) {
        const t = document.getElementById('ksd-set-tip');
        if (t) t.textContent = text || '';
    }

    async function readSteamSid(btn) {
        btn.disabled = true;
        setSettingsTip('读取中…');
        try {
            const sid = await STEAM.fetchSessionId();
            if (settingsDraft) settingsDraft.steamSessionId = sid;
            const inp = document.getElementById('ksd-sid');
            if (inp) inp.value = sid;
            syncSettingsDirty();
            setSettingsTip('已读到 sessionID');
        } catch (e) {
            setSettingsTip(e.message);
        } finally {
            btn.disabled = false;
        }
    }

    async function clearHbCache(btn) {
        if (hbPurRun || hbPurBusy || hbLibRun || hbLibQueueRun) { setSettingsTip('正在扫描，先停止'); return; }
        const yes = await askConfirm('将清空 Humble 扫描缓存，下次扫描重新收集全部页面。', '确认清空');
        if (!yes) { setSettingsTip('已取消'); return; }
        if (btn) btn.disabled = true;
        hbPurClear();
        syncHbCacheText();
        if (SITE.id === 'humble') {
            closeLib();
            hbLibPick = '';
            if (getRoute().type === 'list') {
                state.rows = [];
                renderDetail();
            }
            renderStatus();
        }
        if (btn) btn.disabled = false;
        setSettingsTip('已清空缓存');
    }

    function refreshUI() {
        syncInlineKeys();
        removePanel();
        panelKind = '';
        ensureUI();
    }

    function applySettings() {
        if (!settingsDraft) return;
        for (const k of PERSIST_KEYS) CONFIG[k] = settingsDraft[k];
        saveConfig();
        closeSettings();
        refreshUI();
    }

    function setScope(scope) {
        const next = (scope === 'all') ? 'all' : 'page';
        const changed = state.scope !== next;
        state.scope = next;
        if (changed) clearLog();
        renderStatus();
    }

    function setStatus(text) {
        const line = state.authMissing ? text + ' · 未读到登录态' : text;
        const el = document.getElementById('ksd-status');
        if (el) {
            el.textContent = line;
            el.classList.toggle('ksd-live', !!state.busy && !!text);
        }
        const ratio = parseProgress(text);
        setProgressBar('ksd-prog', !!state.busy && !!text, ratio);
        if (!hbLibOp) return;
        setProgressBar('ksd-lib-prog', !!text, ratio);
        const lib = document.getElementById('ksd-lib');
        if (lib && lib.classList.contains('ksd-open')) libSay(line);
    }

    function pageStatus(text) {
        const el = document.getElementById('ksd-status');
        if (el) {
            el.textContent = state.authMissing ? text + ' · 未读到登录态' : text;
            el.classList.toggle('ksd-live', !!state.busy);
        }
        if (!state.busy) setProgressBar('ksd-prog', false, 0);
    }

    function renderScope() {
        const panel = document.getElementById('ksd-panel');
        if (!panel) return;
        for (const b of Array.from(panel.querySelectorAll('button[data-scope]'))) {
            const on = b.getAttribute('data-scope') === state.scope;
            b.classList.toggle('ksd-on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
    }

    function renderSegCounts(freshN, revN) {
        const panel = document.getElementById('ksd-panel');
        if (!panel) return;
        const has = state.rows.length > 0;
        const fN = freshN !== undefined ? freshN : freshRevealed().length;
        const rN = revN !== undefined ? revN : revealedRows().length;
        const items = [
            ['copy', '本次', fN], ['copyAll', '全部', rN],
            ['activate', '本次', fN], ['activateAll', '全部', rN],
        ];
        for (const [act, base, n] of items) {
            const b = panel.querySelector('button[data-act="' + act + '"]');
            if (!b) continue;
            const txt = has ? base + ' ' + n : base;
            if (b.textContent !== txt) b.textContent = txt;
            b.classList.toggle('ksd-on', n > 0);
        }
    }

    function renderStatus() {
        const revable = revealableRows();
        const total = revable.length;
        let revealed = 0;
        const freshSet = state.freshRows.length ? new Set(state.freshRows.map(rowKey)) : null;
        let freshN = 0;
        for (let i = 0; i < total; i++) {
            const r = revable[i];
            if (!r.key) continue;
            revealed++;
            if (freshSet && freshSet.has(rowKey(r))) freshN++;
        }
        const pending = total - revealed;
        const skipped = skippedRows().length;
        renderScope();
        renderSegCounts(freshN, revealed);
        const count = document.getElementById('ksd-count');
        if (count) {
            const cText = (SITE.id === 'humble' && hbNewSite())
                ? (hbPur.rows.length ? '缓存 ' + hbPur.rows.length + ' 个条目' : '')
                : ('已刮 ' + revealed + ' / 共 ' + total);
            if (count.textContent !== cText) count.textContent = cText;
        }
        if (state.busy) return;
        if (state.hint && Date.now() < state.hint.until) { pageStatus(state.hint.text); return; }
        const route = getRoute();
        if (SITE.id === 'humble' && hbNewSite() && route.type === 'list') {
            const idx = hbLibIndex();
            const lib = idx.counts;
            pageStatus(lib.total
                ? ('缓存 ' + lib.total + ' 个条目 · ' + idx.bundles.length + ' 个包 · 已刮 ' + lib.got
                    + ' · 缺Key ' + lib.nokey + ' · 点「扫描」查新增')
                : '点「扫描」建立索引');
            return;
        }
        const head = (SITE.id === 'humble' && hbNewSite()) ? ''
            : ('范围=' + (state.scope === 'all' ? '全部' : '本页') + ' · ');
        if (state.rows.length && !cacheFresh(route)) {
            pageStatus(head + '数据待刷新（点「扫描」或「一键刮Key」）');
            return;
        }
        if (!total && !skipped) {
            if (SITE.id === 'humble' && hbNewSite()) {
                const idx = hbLibIndex();
                const c = idx.counts;
                if (!c.total) { pageStatus(head + '点「扫描」建立索引'); return; }
                pageStatus(head + '缓存 ' + c.total + ' 个条目 · ' + idx.bundles.length + ' 个包'
                    + ' · 已刮 ' + c.got + ' · 点「扫描」查新增');
                return;
            }
            pageStatus(head + '点「一键刮Key」或「扫描」开始');
            return;
        }
        const claims = claimRows().length;
        const unprobed = claims ? claimRows().filter((r) => !(r.raw && r.raw.probed)).length : 0;
        pageStatus(head + '待刮 ' + pending + ' 个'
            + (claims ? ' · 待领取 ' + claims + ' 个' + (unprobed ? '（核对中）' : '') : '')
            + (skipped ? ' · 跳过 ' + skipped + ' 个' : ''));
    }

    function detailWanted() {
        if (SITE.id === 'humble' && hbNewSite()) return false;
        return state.rows.length > 0;
    }

    function renderCards(panel) {
        const res = panel.querySelector('#ksd-res');
        const cards = panel.querySelector('#ksd-cards');
        const chips = panel.querySelector('#ksd-res-chips');
        if (!res || !cards) return;
        const want = detailWanted();
        if (res.hidden !== !want) res.hidden = !want;
        syncPanelLogs(panel);
        if (!want) { lastCardsSig = ''; return; }
        const pending = pendingRows();
        const fresh = freshRevealed();
        const older = olderRevealed();
        const skipped = skippedRows();
        const sig = pending.length + ':' + fresh.length + ':' + older.length + ':' + skipped.length
            + ':' + state.rows.map((r) => r.key || r.skipReason || '').join('|');
        if (sig === lastCardsSig) return;
        lastCardsSig = sig;
        if (chips) {
            const cp = [];
            if (pending.length) cp.push('<span class="ksd-rchip ksd-rchip-warn">待刮 ' + pending.length + '</span>');
            if (fresh.length) cp.push('<span class="ksd-rchip ksd-rchip-ok">新刮 ' + fresh.length + '</span>');
            if (older.length) cp.push('<span class="ksd-rchip">已刮 ' + older.length + '</span>');
            if (skipped.length) cp.push('<span class="ksd-rchip ksd-rchip-dim">跳过 ' + skipped.length + '</span>');
            chips.innerHTML = cp.join('');
        }
        const freshSet = new Set(fresh.map(rowKey));
        const all = revealableRows().concat(skipped);
        const sections = [];
        for (const [oid, list] of groupBy(all, copyGroupOf)) {
            const title = list[0].orderName || oid;
            const url = list.some((r) => !r.key && r.redeemable !== false) ? orderUrl(oid) : '';
            sections.push('<div class="ksd-card-grp"><span>' + escapeHtml(title) + '</span>'
                + (url ? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener" title="打开订单">'
                    + '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 2h5v5"/><path d="M14 2 7.5 8.5"/><path d="M12.5 9.5v2.7a1.8 1.8 0 0 1-1.8 1.8H3.8A1.8 1.8 0 0 1 2 12.2V5.3c0-1 .8-1.8 1.8-1.8h2.7"/></svg></a>' : '')
                + '</div>');
            for (const r of list) {
                const key = r.key ? String(r.key) : '';
                const isFresh = key && freshSet.has(rowKey(r));
                const tone = key ? 'ok' : (r.redeemable === false ? 'dim' : 'warn');
                const right = key
                    ? (isFresh ? '<span class="ksd-rchip ksd-rchip-ok">新</span>' : '')
                        + '<code class="ksd-ckey" data-card-copy="' + escapeHtml(key) + '" title="点击复制">' + escapeHtml(key) + '</code>'
                        + '<button type="button" class="ksd-ccopy" data-card-copy="' + escapeHtml(key) + '">复制</button>'
                    : '<span class="ksd-cst' + (tone === 'warn' ? ' ksd-cst-warn' : '') + '">'
                        + escapeHtml(r.skipReason || '待刮') + '</span>';
                sections.push('<div class="ksd-card-row">'
                    + '<i class="ksd-cdot ksd-cdot-' + tone + '"></i>'
                    + '<span class="ksd-cnm" title="' + escapeHtml(r.name) + '">' + escapeHtml(r.name) + '</span>'
                    + '<span class="ksd-cright">' + right + '</span>'
                    + '</div>');
            }
        }
        cards.innerHTML = sections.join('');
    }

    function renderDetail() {
        const panel = document.getElementById('ksd-panel');
        const ta = panel ? panel.querySelector('textarea') : null;
        if (!ta) return;
        const want = detailWanted();
        if (ta.hidden !== !want) ta.hidden = !want;
        renderCards(panel);
        const body = buildDetailText();
        const text = (body || '（暂无数据，点「一键刮Key」或「扫描」）')
            + (state.logs.length ? '\n\n--- 日志 ---\n' + state.logs.slice(-60).join('\n') : '');
        if (text === lastDetailText) return;
        lastDetailText = text;
        const scrollTop = ta.scrollTop;
        ta.value = text;
        ta.scrollTop = scrollTop;
    }

    let panelAnchorEl = null;
    let panelAnchorFallback = false;

    function removePanel() {
        const el = document.getElementById('ksd-panel');
        if (el) el.remove();
        panelAnchorEl = null;
        panelAnchorFallback = false;
    }

    function ensureUI() {
        const route = getRoute();

        applyCss();

        const uiKey = routeUiKey(route);
        if (uiKey !== state.uiRoute) {
            state.uiRoute = uiKey;
            resetForRoute(route);
        }

        if (route.type === 'other') { panelKind = ''; removePanel(); return; }

        let panel = document.getElementById('ksd-panel');
        const anchor = findAnchor();
        const wantFixed = !anchor;

        if (!panel || panelKind !== route.type) {
            removePanel();
            panel = buildPanel(route);
            document.body.appendChild(panel);
            panelKind = route.type;
            lastDetailText = null;
            lastCardsSig = '';
            restoreLog();
        }

        if (wantFixed) {
            panel.classList.add('ksd-fixed');
            if (panel.parentElement !== document.body) document.body.appendChild(panel);
            panelAnchorEl = null;
            panelAnchorFallback = true;
        } else {
            panel.classList.remove('ksd-fixed');
            panelAnchorFallback = !!anchor.fallback;
            if (anchor.mode === 'after') {
                const ref = anchor.noFloat ? anchor.el : anchorAfter(anchor.el);
                panelAnchorEl = ref;
                if (panel.previousElementSibling !== ref || panel.parentElement !== ref.parentElement) {
                    ref.insertAdjacentElement('afterend', panel);
                }
            } else if (anchor.mode === 'before') {
                panelAnchorEl = anchor.el;
                if (panel.nextElementSibling !== anchor.el || panel.parentElement !== anchor.el.parentElement) {
                    anchor.el.parentElement.insertBefore(panel, anchor.el);
                }
            } else {
                panelAnchorEl = anchor.el;
                if (panel.parentElement !== anchor.el || panel !== anchor.el.firstElementChild) {
                    anchor.el.insertBefore(panel, anchor.el.firstElementChild);
                }
            }
        }

        renderStatus();
        renderDetail();
        syncInlineKeys();
        hbSyncCurrentContent();

        const autoDetail = autoDetailRoute(route);
        if (autoDetail && !state.busy && state.scannedHref !== location.href) {
            state.scannedHref = location.href;
            const epoch = routeEpoch;
            setTimeout(() => {
                if (epoch === routeEpoch && !state.busy && !state.scannedRoute) doScan();
            }, 0);
        }
    }

    let uiTimer = 0;
    let uiObs = null;
    let lastHref = location.href;

    function scheduleUI(delay) {
        if (typeof document === 'undefined' || !document || document.hidden) return;
        if (uiTimer) return;
        uiTimer = setTimeout(() => {
            uiTimer = 0;
            if (typeof document === 'undefined' || !document || !document.body) return;
            lastHref = location.href;
            ensureUI();
        }, delay || 60);
    }

    function hasForeignAddedNode(muts, panel) {
        for (let i = 0; i < muts.length; i++) {
            const list = muts[i].addedNodes;
            if (!list || !list.length) continue;
            for (let j = 0; j < list.length; j++) {
                const n = list[j];
                if (n.nodeType !== 1) continue;
                if (n === panel || (panel && panel.contains(n))) continue;
                if (n.id && n.id.indexOf('ksd-') === 0) continue;
                return true;
            }
        }
        return false;
    }

    function startUiObserver() {
        if (uiObs || typeof MutationObserver !== 'function') return;
        const target = document.body || document.documentElement;
        if (!target) return;
        uiObs = new MutationObserver((muts) => {
            if (typeof document === 'undefined' || !document || document.hidden) return;
            if (location.href !== lastHref) { scheduleUI(50); return; }
            const panel = document.getElementById('ksd-panel');
            if (!panel && getRoute().type !== 'other') { scheduleUI(60); return; }
            if (!panel) return;
            if (panelAnchorEl && !panelAnchorEl.isConnected) { scheduleUI(60); return; }
            if (panel.classList.contains('ksd-fixed') || panelAnchorFallback) {
                if (hasForeignAddedNode(muts, panel)) { scheduleUI(80); return; }
            }
        });
        uiObs.observe(target, { childList: true, subtree: true });
    }

    function initGlobals() {
        try { W.localStorage.removeItem(STORE_ACTIVATED); } catch (e) {}
        if (CONFIG.steamSessionId) STEAM.sessionId = CONFIG.steamSessionId;
        document.addEventListener('visibilitychange', () => {
            if (typeof document === 'undefined' || !document) return;
            if (document.hidden) hbPurFlush();
            else scheduleUI(40);
        });
        window.addEventListener('pagehide', () => {
            hbPurFlush();
            if (uiObs) { uiObs.disconnect(); uiObs = null; }
        });
    }

    initGlobals();
    hbChosenLoad();
    digCarryLoad();
    hbPurLoad();
    hbLibBootNeed = !!(hbPur.needFull && hbPur.rows.length);
    ensureUI();
    startUiObserver();
    digResume();
    hbPurResume();
    for (const ms of [1500, 4000, 8000, 15000, 25000]) {
        setTimeout(() => { try { hbSyncCurrentContent(); hbLibAutoRebuild(); } catch (e) {} }, ms);
    }

    window.addEventListener('popstate', () => scheduleUI(50));
    window.addEventListener('hashchange', () => scheduleUI(50));
    try {
        const _push = history.pushState.bind(history);
        history.pushState = function () {
            const r = _push.apply(history, arguments);
            scheduleUI(70);
            return r;
        };
        const _replace = history.replaceState.bind(history);
        history.replaceState = function () {
            const r = _replace.apply(history, arguments);
            scheduleUI(70);
            return r;
        };
    } catch (e) {}
})();
