import React from 'react'
import { useFetch } from '../hooks/useFetch';
import { useCounter } from '../hooks/useCounter';
import { Loading } from '../components/Loading';
import { Card } from '../components/Card';

export const CustomHook = () => {
    const { counter, decrement, increment } = useCounter(1);
    const { data, hasError, isLoading } = useFetch(`https://picsum.photos/id/${counter}/info`);

  return (
    <>
        <h1>Información de Fotografías</h1>
        <hr/>
        <h2>{data?.name}</h2>
        {isLoading ? <Loading/>
            : (<Card id={counter} author={data.author} photo={data.download_url} />)}
        <button className="btn btn-primary" onClick={() => decrement()}>Anterior</button>
        <button className="btn btn-primary" onClick={() => increment()}>Siguiente</button>
    </>
  )
}