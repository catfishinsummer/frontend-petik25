function Costumer({ nama, alamat, membership }) {
    return (
        <>
           <ul>
                <li>Nama : {nama}</li>
                <li>Alamat : {alamat}</li>
                <li>Membership : {membership}</li>
            </ul>
            <button>Detail</button>
        </>
    )
}

export default Costumer;